import { useEffect } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import type { TaskNodeData } from '../../types/workflow';

const schema = z.object({
  type: z.literal('task'),
  title: z.string().min(1, 'Title is required'),
  description: z.string(),
  assignee: z.string(),
  dueDate: z.string(),
  customFields: z.array(
    z.object({
      key: z.string(),
      value: z.string(),
    }),
  ),
});

type FormData = z.infer<typeof schema>;

interface TaskNodeFormProps {
  data: TaskNodeData;
  onChange: (partial: Partial<TaskNodeData>) => void;
  onDelete: () => void;
}

export function TaskNodeForm({ data, onChange, onDelete }: TaskNodeFormProps) {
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
    name: 'customFields',
  });

  useEffect(() => {
    reset(data);
  }, [data, reset]);

  useEffect(() => {
    const subscription = watch((values) => {
      onChange(values as Partial<TaskNodeData>);
    });
    return () => subscription.unsubscribe();
  }, [watch, onChange]);

  return (
    <div className="form-panel">
      <h3 className="panel-title">Task Node</h3>

      <div className="form-group">
        <label className="form-label">Title</label>
        <input className="form-input" {...register('title')} />
        {errors.title ? <p className="form-error">{errors.title.message}</p> : null}
      </div>

      <div className="form-group">
        <label className="form-label">Description</label>
        <textarea className="form-input form-textarea" {...register('description')} />
      </div>

      <div className="form-group">
        <label className="form-label">Assignee</label>
        <input className="form-input" {...register('assignee')} />
      </div>

      <div className="form-group">
        <label className="form-label">Due Date</label>
        <input className="form-input" type="date" {...register('dueDate')} />
      </div>

      <div className="form-group">
        <div className="panel-row">
          <label className="form-label">Custom Fields</label>
          <button className="btn-secondary" type="button" onClick={() => append({ key: '', value: '' })}>
            Add Row
          </button>
        </div>
        {fields.map((field, index) => (
          <div className="kv-row" key={field.id}>
            <input className="form-input" placeholder="Key" {...register(`customFields.${index}.key`)} />
            <input className="form-input" placeholder="Value" {...register(`customFields.${index}.value`)} />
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
