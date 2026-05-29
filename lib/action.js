'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';

import { getMeal, saveMeal } from './meals';

function isTextInvalid(text) {
  return !text || text.trim() === '';
}

function isEmailInvalid(email) {
  return !email.includes('@');
}

function isFileInvalid(file) {
  return !file || file.size === 0;
}

export async function shareMeal(prevState, formData) {
  const meal = {
    title: formData.get('title'),
    summary: formData.get('summary'),
    instructions: formData.get('instructions'),
    image: formData.get('image'),
    creator: formData.get('name'),
    creator_email: formData.get('email'),
  };

  if (
    isTextInvalid(meal.title) ||
    isTextInvalid(meal.summary) ||
    isTextInvalid(meal.instructions) ||
    isTextInvalid(meal.creator) ||
    isTextInvalid(meal.creator_email) ||
    isEmailInvalid(meal.creator_email || isFileInvalid(meal.image))
  ) {
    return {
      message: 'Invalid input',
    };
  }

  if (await getMeal(meal.title)) {
    return {
      message: `A meal already existed with title ${meal.title}`,
    };
  }

  await saveMeal(meal);
  revalidatePath('/meals');
  redirect('/meals');
}
