import express from 'express'
import User from '../models/userModel.js'
import { protect } from '../middleware/authMiddleware.js'

const router = express.Router()

// Add product to wishlist
router.post('/:id', protect, async (req, res) => {
  const user = await User.findById(req.user._id)

  if (!user.wishlist.includes(req.params.id)) {
    user.wishlist.push(req.params.id)
    await user.save()
  }

  res.json(user.wishlist)
})

// Get wishlist
router.get('/', protect, async (req, res) => {
  const user = await User.findById(req.user._id).populate('wishlist')

  res.json(user.wishlist)
})

// Remove product from wishlist
router.delete('/:id', protect, async (req, res) => {
  const user = await User.findById(req.user._id)

  user.wishlist = user.wishlist.filter(
    item => item.toString() !== req.params.id
  )

  await user.save()

  res.json(user.wishlist)
})

export default router