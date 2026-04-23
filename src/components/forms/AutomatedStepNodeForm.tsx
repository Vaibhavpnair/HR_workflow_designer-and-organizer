import { useEffect } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import type { AutomatedStepNodeData } from '../../types/workflow';
import { useAutomations } from '../../hooks/useAutomations';

const schema = z.object({
  type: z.literal('automated_step'),
  title: z.string().min(1, 'Title is required'),
  actionId: z.string().min(1, 'Action is required'),
  actionParams: z.array(
    z.object({
      key: z.string(),
      value: z.string(),
    }),
  ),
});

type FormData = z.infer<typeof schema>;

interface AutomatedStepNodeFormProps {
  data: AutomatedStepNodeData;
  onChange: (partial: Partial<AutomatedStepNodeData>) => void;
  onDelete: () => void;
}

export function AutomatedStepNodeForm({ data, onChange, onDelete }: AutomatedStepNodeFormProps) {
  const { automations, loading } = useAutomations();

  const {
    register,
    control,
    watch,
    reset,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: data,
    mode: 'onChange',
  });

  const { fields } = useFieldArray({
    control,
    name: 'actionParams',
  });

  const actionId = watch('actionId');

  useEffect(() => {
    reset(data);
  }, [data, reset]);

  useEffect(() => {
    const subscription = watch((values) => {
      onChange(values as Partial<AutomatedStepNodeData>);
    });
    return () => subscription.unsubscribe();
  }, [watch, onChange]);

  useEffect(() => {
    const selected = automations.find((a) => a.id === actionId);
    if (!selected) {
      return;
    }

    const mappedParams = selected.params.map((paramName) => {
      const existing = data.actionParams.find((param) => param.key === paramName);
      return { key: paramName, value: existing?.value ?? '' };
    });

    setValue('actionParams', mappedParams, { shouldDirty: true });
  }, [actionId, automations, setValue, data.actionParams]);

  return (
    <div className="form-panel">
      <h3 className="panel-title">Automated Step Node</h3>

      <div className="form-group">
        <label className="form-label">Title</label>
        <input className="form-input" {...register('title')} />
        {errors.title ? <p className="form-error">{errors.title.message}</p> : null}
      </div>

      <div className="form-group">
        <label className="form-label">Action</label>
        <select className="form-input" {...register('actionId')}>
          <option value="">Select an automation action</option>
          {automations.map((action) => (
            <option key={action.id} value={action.id}>
              {action.label}
            </option>
          ))}
        </select>
        {loading ? <p className="form-hint">Loading actions...</p> : null}
        {errors.actionId ? <p className="form-error">{errors.actionId.message}</p> : null}
      </div>

      <div className="form-group">
        <label className="form-label">Action Params</label>
        {fields.length === 0 ? <p className="form-hint">Select an action to configure parameters.</p> : null}
        {fields.map((field, index) => (
          <div className="form-group" key={field.id}>
            <label className="form-label">{field.key}</label>
            <input className="form-input" {...register(`actionParams.${index}.value`)} placeholder={`Value for ${field.key}`} />
            <input type="hidden" {...register(`actionParams.${index}.key`)} />
          </div>
        ))}
      </div>

      <button className="btn-danger" type="button" onClick={onDelete}>
        Delete Node
      </button>
    </div>
  );
}
