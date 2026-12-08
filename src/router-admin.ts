import express from 'express';
const routerAdmin = express.Router();
import shopConroller from './controllers/shop.controller';
import productController from './controllers/product.controller';
import makeUploader from './libs/utils/uploader';


/* Restaurant */
routerAdmin.get('/', shopConroller.goHome);

routerAdmin
.get('/login', shopConroller.getLogin)
.post('/login', shopConroller.processLogin);

routerAdmin
.get('/signup', shopConroller.getSignup)
.post("/signup",  makeUploader("members").single("memberImage"), shopConroller.processSignup);

routerAdmin.get('/logout', shopConroller.logout);
routerAdmin.get('/check-me', shopConroller.checkAuthSession);

/* Product */

routerAdmin.get('/product/all', 
    shopConroller.verifyShop,
    productController.getAllProducts);

routerAdmin.post("/product/create", 
    shopConroller.verifyShop,           // Midlleware
    // uploadProductImage.single('productImage'),
    makeUploader("products").array("productImages", 5),
    productController.createNewProduct);

routerAdmin.post("/product/:id",                        //param
    shopConroller.verifyShop,
    productController.updateChosenProduct);

/* User */
routerAdmin.get("/user/all", 
    shopConroller.verifyShop,
    shopConroller.getUsers
);
routerAdmin.post("/user/edit", 
    shopConroller.verifyShop,
    shopConroller.updateChosenUser
);



export default routerAdmin;