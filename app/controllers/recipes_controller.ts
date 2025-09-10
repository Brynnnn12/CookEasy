import type { HttpContext } from '@adonisjs/core/http'
import Recipe from '#models/recipe'
import Category from '#models/category'
import { RecipeValidator } from '#validators/recipe'

export default class RecipesController {
  public async create({ view }: HttpContext) {
    const categories = await Category.all()
    return view.render('pages/recipes/create', { categories })
  }

  public async store({ request, response }: HttpContext) {
    const payload = await RecipeValidator.validate(request.all())
    const recipe = await Recipe.create(payload)
    return response.redirect().toRoute('recipes.show', { id: recipe.id })
  }

  public async index({ view }: HttpContext) {
    const recipes = await Recipe.all()
    await Promise.all(recipes.map((recipe) => recipe.load('category')))
    const categories = await Category.all()
    return view.render('pages/recipes/index', { recipes, categories })
  }

  public async show({ params, view }: HttpContext) {
    const recipe = await Recipe.find(params.id)
    if (!recipe) {
      return view.render('errors/not_found')
    }
    await recipe.load('category')
    return view.render('pages/recipes/show', { recipe })
  }

  public async edit({ params, view }: HttpContext) {
    const recipe = await Recipe.find(params.id)
    if (!recipe) {
      return view.render('errors/not_found')
    }
    await recipe.load('category')
    const categories = await Category.all()
    return view.render('pages/recipes/edit', { recipe, categories })
  }

  public async update({ params, request, view }: HttpContext) {
    const recipe = await Recipe.find(params.id)
    if (!recipe) {
      return view.render('errors/not_found')
    }
    const payload = await RecipeValidator.validate(request.all())
    recipe.merge(payload)
    await recipe.save()
    return view.render('pages/recipes/show', { recipe })
  }

  public async delete({ params, response }: HttpContext) {
    const recipe = await Recipe.find(params.id)
    if (!recipe) {
      return response.notFound({ message: 'Recipe not found' })
    }
    await recipe.delete()
    return response.redirect().toRoute('recipes.index')
  }
}
