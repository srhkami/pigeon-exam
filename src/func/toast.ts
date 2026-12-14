import toast, {type Renderable} from 'react-hot-toast';
import {toastMessages, type ToastConfig as SharedToastConfig} from '@pigeon/utils';
import {getUserFacingErrorMessage} from './api-error.ts';

export type ToastError = unknown;
export type ToastConfig = SharedToastConfig<Extract<Renderable, object>>;

export default async function showToast<T>(
  func: Promise<T> | (() => Promise<T>),
  option?: ToastConfig,
) {
  return toast.promise(func, toastMessages(option, getUserFacingErrorMessage));
}
