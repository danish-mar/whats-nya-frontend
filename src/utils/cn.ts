/**
 * File: Class Name Utility
 * Description: Merge Tailwind classes with clsx and tailwind-merge
 * Path: ./client/src/utils/cn.ts
 */

import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
