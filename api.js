const Products = require('./products')
const autoCatch = require('./lib/auto-catch') // if you have lib/auto-catch.js

async function handleRoot(req, res) {
  res.sendFile(require('path').join(__dirname, '/index.html'))
}

async function listProducts(req, res) {
  const { offset = 0, limit = 25, tag } = req.query
  res.json(await Products.list({
    offset: Number(offset),
    limit: Number(limit),
    tag
  }))
}

async function getProduct(req, res, next) {
  const { id } = req.params
  const product = await Products.get(id)
  if (!product) return next()
  res.json(product)
}

async function createProduct(req, res) {
  console.log('Creating product:', req.body)
  res.status(201).json(req.body)
}

async function updateProduct(req, res) {
  console.log('Updating product:', req.params.id, req.body)
  res.status(200).json({ message: `Product ${req.params.id} updated`, data: req.body })
}

async function deleteProduct(req, res) {
  console.log('Deleting product:', req.params.id)
  res.status(202).json({ message: `Product ${req.params.id} deleted` })
}

module.exports = autoCatch({
  handleRoot,
  listProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct
})
