/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'

router.get('/', [() => import('../app/controllers/home_controller.js'), 'index']).as('home')
router.resource('recipes', () => import('../app/controllers/recipes_controller.js'))
router.resource('categories', () => import('../app/controllers/categories_controller.js'))
