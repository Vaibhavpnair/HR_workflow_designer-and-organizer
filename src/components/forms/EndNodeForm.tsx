import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import type { EndNodeData } from '../../types/workflow';

const schema = z.object({
  type: z.literal('end'),
  endMessage: z.string(),
  summaryFlag: z.boolean(),
});

type FormData = z.infer<typeof schema>;

interface EndNodeFormProps {
  data: EndNodeData;
  onChange: (partial: Partial<EndNodeData>) => void;
  onDelete: () => void;
}

export function EndNodeForm({ data, onChange, onDelete }: EndNodeFormProps) {
  const { register, watch, reset } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: data,
    mode: 'onChange',
  });

  useEffect(() => {
    reset(data);
  }, [data, reset]);

  useEffect(() => {
    const subscription = watch((values) => {
      onChange(values as Partial<EndNodeData>);
    });
    return () => subscription.unsubscribe();
  }, [watch, onChange]);

  return (
    <div className="form-panel">
      <h3 className="panel-title">End Node</h3>

      <div className="form-group">
        <label className="form-label">End Message</label>
        <input className="form-input" {...register('endMessage')} />
      </div>

      <div className="form-group checkbox-group">
        <label className="form-label checkbox-label">
          <input type="checkbox" {...register('summaryFlag')} />
          Include Summary Flag
        </label>
      </div>

      <button className="btn-danger" type="button" onClick={onDelete}>
        Delete Node
      </button>
    </div>
  );
}
