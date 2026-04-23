import { useEffect } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import type { StartNodeData } from '../../types/workflow';

const schema = z.object({
  type: z.literal('start'),
  title: z.string().min(1, 'Title is required'),
  metadata: z.array(
    z.object({
      key: z.string(),
      value: z.string(),
    }),
  ),
});

type FormData = z.infer<typeof schema>;

interface StartNodeFormProps {
  data: StartNodeData;
  onChange: (partial: Partial<StartNodeData>) => void;
  onDelete: () => void;
}

export function StartNodeForm({ data, onChange, onDelete }: StartNodeFormProps) {
  const {
    register,
    control,
    watch,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: data,
    mode: 'onChange',
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'metadata',
  });

  useEffect(() => {
    reset(data);
  }, [data, reset]);

  useEffect(() => {
    const subscription = watch((values) => {
      onChange(values as Partial<StartNodeData>);
    });
    return () => subscription.unsubscribe();
  }, [watch, onChange]);

  return (
    <div className="form-panel">
      <h3 className="panel-title">Start Node</h3>

      <div className="form-group">
        <label className="form-label">Title</label>
        <input className="form-input" {...register('title')} />
        {errors.title ? <p className="form-error">{errors.title.message}</p> : null}
      </div>

      <div className="form-group">
        <div className="panel-row">
          <label className="form-label">Metadata</label>
          <button className="btn-secondary" type="button" onClick={() => append({ key: '', value: '' })}>
            Add Row
          </button>
        </div>
        {fields.map((field, index) => (
          <div className="kv-row" key={field.id}>
            <input className="form-input" placeholder="Key" {...register(`metadata.${index}.key`)} />
            <input className="form-input" placeholder="Value" {...register(`metadata.${index}.value`)} />
            <button className="btn-danger-light" type="button" onClick={() => remove(index)}>
              Remove
            </button>
          </div>
        ))}
      </div>

      <button className="btn-danger" type="button" onClick={onDelete}>
        Delete Node
      </button>
    </div>
  );
}
