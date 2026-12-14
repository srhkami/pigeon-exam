import {copy as copyWithToast} from "@pigeon/utils";
import showToast from "./toast.ts";

export default function copy(text: string) {
  copyWithToast(text, showToast);
}