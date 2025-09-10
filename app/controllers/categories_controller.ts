import type { HttpContext } from '@adonisjs/core/http'

import Category from '#models/category'
import Recipe from '#models/recipe'
import { CategoryValidator } from '#validators/category'

export default class CategoriesController {
  public async create({ view }: HttpContext) {
    return view.render('pages/categories/create')
  }

  public async store({ request, response }: HttpContext) {
    const payload = await CategoryValidator.validate(request.all())
    const category = await Category.create(payload)
    return response.redirect().toRoute('categories.show', { id: category.id })
  }

  public async index({ view }: HttpContext) {
    const categories = await Category.all()
    return view.render('pages/categories/index', { categories })
  }

  public async show({ params, view }: HttpContext) {
    const category = await Category.find(params.id)
    if (!category) {
      return view.render('errors/not_found')
    }
    const recipes = await Recipe.query().where('categoryId', params.id)
    return view.render('pages/categories/show', { category, recipes })
  }

  public async edit({ params, view }: HttpContext) {
    const category = await Category.find(params.id)
    if (!category) {
      return view.render('errors/not_found')
    }
    return view.render('pages/categories/edit', { category })
  }

  public async update({ params, request, view }: HttpContext) {
    const category = await Category.find(params.id)
    if (!category) {
      return view.render('errors/not_found')
    }
    const payload = await CategoryValidator.validate(request.all())
    category.merge(payload)
    await category.save()
    return view.render('pages/categories/show', {
      category,
      recipes: await Recipe.query().where('categoryId', params.id),
    })
  }

  public async delete({ params, response }: HttpContext) {
    const category = await Category.find(params.id)
    if (!category) {
      return response.notFound({ message: 'Category not found' })
    }
    await category.delete()
    return response.redirect().toRoute('categories.index')
  }
}
