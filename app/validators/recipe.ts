import vine from '@vinejs/vine'

export const RecipeValidator = vine.compile(
  vine.object({
    title: vine.string().trim().minLength(3).maxLength(100),
    ingredients: vine.string().trim().minLength(10),
    instructions: vine.string().trim().minLength(10),
    categoryId: vine.number().min(1),
  })
)
