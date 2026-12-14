import {reportFormError} from '@pigeon/utils';
import toast from 'react-hot-toast';
import type {FieldValues, UseFormSetError} from 'react-hook-form';
import {getUserFacingErrorMessage} from './api-error.ts';

export default function showFormError<TFieldValues extends FieldValues>(err: unknown, setError: UseFormSetError<TFieldValues>) {
  void setError;
  const message = getUserFacingErrorMessage(err, {fallback: '表單送出失敗，請稍後再試。'});
  reportFormError(message, {toast: toast.error});
}
