import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import LoginPage from './LoginPage.jsx'
import Register from './Register.jsx'
import RecipeForm from './RecipeForm.jsx'
import RecipesList from './RecipesList.jsx'
import DetailPage from './DetailPage.jsx'
import RecipesCategory from './RecipesCategory.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>



         <Route
          path="/"
          element={<RecipesList />}
        />

        <Route
          path="/:id"
          element={<DetailPage />}
        />


        <Route
          path="/login"
          element={<LoginPage />}
        />


        <Route
          path="register"
          element={<Register />}
        />

        <Route
          path="recipe-form"
          element={<RecipeForm />}
        />

         <Route
          path="recipes-category"
          element={<RecipesCategory />}
        />


      </Routes>

    </BrowserRouter>
  </StrictMode>,
)
