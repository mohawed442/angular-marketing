import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () =>
      import('./shared/components/home/home')
        .then(m => m.Home) ,
        title: 'fresh_market'
  },  
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'index', redirectTo: 'home', pathMatch: 'full' },
  {
    path: 'track-order',
    loadComponent: () =>
      import('./shared/components/track-order/track-order')
        .then(m => m.TrackOrder),
        title: 'track-order'
  },{
    path: 'contact-me',
    loadComponent: () =>
      import('./shared/components/contact-me/contact-me')
        .then(m => m.ContactMe),
        title: 'contact-me'
  },
  {
    path: 'information',
    loadComponent: () =>
      import('./shared/components/information/information')
        .then(m => m.Information)   ,
        title: 'information'
  },{
     path: 'product',
    loadComponent: () =>
      import('./shared/components/product/product')
        .then(m => m.Product),
        title: 'product'
  }
    ,{
     path: 'product-packages',
    loadComponent: () =>
      import('./shared/components/product-packages/product-packages')
        .then(m => m.ProductPackages),
        title: 'product-packages'
  }
    ,{
     path: 'one-product',
    loadComponent: () =>
      import('./shared/components/one-product/one-product')
        .then(m => m.OneProduct),
        title: 'one-product'
  }
  
  ,{
     path: 'user',
    loadComponent: () =>
      import('./features/auth/pages/user/user')
        .then(m => m.User),
        title: 'User'
  }
  ,{
     path: 'login',
    loadComponent: () =>
      import('./features/auth/pages/login/login')
        .then(m => m.Login),
        title: 'login'
  }
  ,{
     path: 'register',
    loadComponent: () =>
      import('./features/auth/pages/register/register')
        .then(m => m.Register),
        title: 'register'
  }
  ,{
     path: 'verify-otp',
    loadComponent: () =>
      import('./features/auth/pages/verify-otp/verify-otp')
        .then(m => m.VerifyOtp),
        title: 'VerifyOtp'
  }
  ,{
     path: 'email-verification',
    loadComponent: () =>
      import('./features/auth/pages/email-verification/email-verification')
        .then(m => m.EmailVerification),
        title: 'EmailVerification'
  }
  ,{
     path: 'phone-verification',
    loadComponent: () =>
      import('./features/auth/pages/phone-verification/phone-verification')
        .then(m => m.PhoneVerification),
        title: 'PhoneVerification'
  }
  ,{
     path: 'reset-password',
    loadComponent: () =>
      import('./features/auth/pages/reset-password/reset-password')
        .then(m => m.ResetPassword),
        title: 'ResetPassword'
  }
  ,{
     path: 'forgot-password/:token',
    loadComponent: () =>
      import('./features/auth/pages/forgot-password/forgot-password')
        .then(m => m.ForgotPassword),
        title: 'ForgotPassword'
  }
  ,{
     path: 'loding',
    loadComponent: () =>
      import('./shared/components/lodning/lodning')
        .then(m => m.Lodning),
        title: 'loding'
  }
  ,{
     path: 'notification',
    loadComponent: () =>
      import('./shared/components/notification/notification')
        .then(m => m.notification),
        title: 'notification'
  },{
     path: '**',
    loadComponent: () =>
      import('./shared/components/not-found/not-found')
        .then(m => m.NotFound),
        title: 'not-found'
  }

];
