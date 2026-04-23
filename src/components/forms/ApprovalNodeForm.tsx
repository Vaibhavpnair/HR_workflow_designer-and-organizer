import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import type { ApprovalNodeData } from '../../types/workflow';

const schema = z.object({
  type: z.literal('approval'),
  title: z.string().min(1, 'Title is required'),
  approverRole: z.string().min(1, 'Approver role is required'),
  autoApproveThreshold: z.number().min(0).max(100),
});

type FormData = z.infer<typeof schema>;

interface ApprovalNodeFormProps {
  data: ApprovalNodeData;
  onChange: (partial: Partial<ApprovalNodeData>) => void;
  onDelete: () => void;
}

const presetRoles = ['Manager', 'HRBP', 'Director'] as const;

export function ApprovalNodeForm({ data, onChange, onDelete }: ApprovalNodeFormProps) {
  const [roleSelectValue, setRoleSelectValue] = useState<string>(
    presetRoles.includes(data.approverRole as (typeof presetRoles)[number]) ? data.approverRole : 'custom',
  );

  const {
    register,
    watch,
    reset,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: data,
    mode: 'onChange',
  });

  useEffect(() => {
    reset(data);
    setRoleSelectValue(
      presetRoles.includes(data.approverRole as (typeof presetRoles)[number]) ? data.approverRole : 'custom',
    );
  }, [data, reset]);

  useEffect(() => {
    const subscription = watch((values) => {
      onChange(values as Partial<ApprovalNodeData>);
    });
    return () => subscription.unsubscribe();
  }, [watch, onChange]);

  return (
    <div className="form-panel">
      <h3 className="panel-title">Approval Node</h3>

      <div className="form-group">
        <label className="form-label">Title</label>
        <input className="form-input" {...register('title')} />
        {errors.title ? <p className="form-error">{errors.title.message}</p> : null}
      </div>

      <div className="form-group">
        <label className="form-label">Approver Role</label>
        <select
          className="form-input"
          value={roleSelectValue}
          onChange={(event) => {
            const nextValue = event.target.value;
            setRoleSelectValue(nextValue);
            if (nextValue !== 'custom') {
              setValue('approverRole', nextValue, { shouldValidate: true, shouldDirty: true });
            }
          }}
        >
          {presetRoles.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
          <option value="custom">Custom</option>
        </select>
      </div>

      {roleSelectValue === 'custom' ? (
        <div className="form-group">
          <label className="form-label">Custom Role</label>
          <input className="form-input" {...register('approverRole')} placeholder="e.g. VP People" />
          {errors.approverRole ? <p className="form-error">{errors.approverRole.message}</p> : null}
        </div>
      ) : null}

      <div className="form-group">
        <label className="form-label">Auto Approve Threshold (%)</label>
        <input
          className="form-input"
          type="number"
          min={0}
          max={100}
          {...register('autoApproveThreshold', { valueAsNumber: true })}
        />
        {errors.autoApproveThreshold ? <p className="form-error">{errors.autoApproveThreshold.message}</p> : null}
      </div>

      <button className="btn-danger" type="button" onClick={onDelete}>
        Delete Node
      </button>
    </div>
  );
}
