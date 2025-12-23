import { useEffect, useState } from 'react';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { AxiosError } from 'axios';
import { toast } from 'sonner';

export type AddTaskForm = {
  id?: string;
  title: string;
  description: string;
  created_at?: string | Date;
};

const schema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(1, 'Description is required'),
});

const useAddTask = (dataEdit?: AddTaskForm, isEdit?: boolean) => {
  const form = useForm<AddTaskForm>({ resolver: zodResolver(schema) });

  const { control, getValues, setValue, reset } = form;

  const [isSubmitSuccess, setSubmitState] = useState(false);
  const [isSubmitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (dataEdit) {
      reset({
        title: dataEdit.title,
        description: dataEdit.description,
      });
    }
  }, [dataEdit, reset]);

  const onSubmit = async (payload: AddTaskForm): Promise<void> => {
    try {
      setSubmitting(true);

      if (!isEdit) {
        // await postTask(payload);
        toast.success('Task created successfully');
      } else {
        if (!dataEdit) return;
        // await updateTask(payload, dataEdit.id);
        toast.success('Task updated successfully');
      }

      setSubmitState(true);
      reset();
    } catch (error) {
      const err = error as AxiosError;

      if (err.response?.status === 403) {
        toast.error('You are not authorized to perform this action');
      } else if (err.response?.status === 422) {
        toast.error('Validation failed');
      } else {
        toast.error('Something went wrong');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number): Promise<void> => {
    try {
      // await deleteTask(id);
      toast.success('Task deleted successfully');
    } catch {
      toast.error('Failed to delete task');
    }
  };

  return {
    ...form,
    control,
    getValues,
    setValue,
    onSubmit,
    handleDelete,
    isSubmitting,
    isSubmitSuccess,
    setSubmitState,
  };
};

export default useAddTask;
