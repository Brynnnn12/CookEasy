import type { HttpContext } from '@adonisjs/core/http'
import Category from '../models/category.js'
import Recipe from '../models/recipe.js'

export default class HomeController {
  public async index({ view }: HttpContext) {
    const categories = await Category.all()
    const recipes = await Recipe.query().preload('category').orderBy('created_at', 'desc').limit(6)

    return view.render('pages/home', { categories, recipes })
  }
}
