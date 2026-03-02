import { Router } from 'express'
import { authMiddleware } from '../middleware/auth.js'
import {
  getFeatured,
  getTrending,
  getPopular,
  getTopRated,
  getUpcoming,
  getAction,
  getComedy,
  getTvTrending,
  getAll
} from '../controllers/movieController.js'

const router = Router()

router.use(authMiddleware)

router.get('/featured', getFeatured)
router.get('/trending', getTrending)
router.get('/popular', getPopular)
router.get('/top-rated', getTopRated)
router.get('/upcoming', getUpcoming)
router.get('/action', getAction)
router.get('/comedy', getComedy)
router.get('/tv-trending', getTvTrending)
router.get('/all', getAll)

export default router
