from django.test import TestCase
from .models import Product


class ProductModelTest(TestCase):

    def setUp(self):
        self.product = Product.objects.create(
            name="Floral Dress",
            price=590.00,
            description="Beautiful floral dress",
            category="Dress",
            stock=10
        )

    def test_product_creation(self):
        self.assertEqual(self.product.name, "Floral Dress")
        self.assertEqual(self.product.price, 590.00)
        self.assertEqual(self.product.category, "Dress")
        self.assertEqual(self.product.stock, 10)

    def test_product_str(self):
        self.assertEqual(str(self.product), "Floral Dress")

    def test_product_default_stock(self):
        product = Product.objects.create(
            name="Black Dress",
            price=890.00,
            description="Elegant black dress",
            category="Dress"
        )

        self.assertEqual(product.stock, 0)