import {notifyError} from '@pigeon/utils';
import toast from "react-hot-toast";
import {getUserFacingErrorMessage, type UserFacingErrorOptions} from "./api-error.ts";

export function showUserFacingError(error: unknown, options: UserFacingErrorOptions = {}) {
  notifyError(error, options, getUserFacingErrorMessage, toast.error);
}