from django.test import TestCase
from django.urls import reverse
from django.contrib.auth.models import User


class HomePageTest(TestCase):

    def test_home_page(self):
        response = self.client.get(reverse('home'))
        self.assertEqual(response.status_code, 200)


class RegisterTest(TestCase):

    def test_register_page(self):
        response = self.client.get(reverse('register'))
        self.assertEqual(response.status_code, 200)


class LoginTest(TestCase):

    def test_login_page(self):
        response = self.client.get(reverse('login'))
        self.assertEqual(response.status_code, 200)

    def test_user_login(self):
        User.objects.create_user(
            username='testuser',
            password='test12345'
        )

        response = self.client.post(
            reverse('login'),
            {
                'username': 'testuser',
                'password': 'test12345'
            }
        )

        self.assertEqual(response.status_code, 302)