var myApp={
    data:function(){
        return {
               
            products:products,
            isCartActive:false,
            cart:[]
            
        }
    },
    methods:{
        addToCart(pro)
        {
            var check=this.cart.some(function(item){
                  return pro.id==item.product.id;
            })
            if(!check){
            this.cart.push({product:pro,quantity:1}) ;  
            }
            else{
                var product=this.cart.find(function(item){
                   return pro.id==item.product.id;
                })
                product.quantity++;
            }
            pro.stock--;
        },
          
        deleteCart(item){
            var num= this.cart.findIndex(function(s){
                 return item.product.id==s.product.id;
            })
              this.cart.splice(num,1);
              var back=this.products.find(function(b){
                return item.product.id==b.id;
              })
              back.stock+=item.quantity;
        },

        deleteOne(item){
                   // قلل الكمية 1
                item.quantity--;

                // رجّع stock واحد فقط للمنتج الأصلي
                var back = this.products.find(function(b){
                    return item.product.id == b.id;
                });
                back.stock++;

                // لو الكمية بقت صفر احذف المنتج من السلة بالكامل
                if(item.quantity == 0){
                    var num = this.cart.findIndex(function(s){
                        return item.product.id == s.product.id;
                    });
                    this.cart.splice(num, 1);
                }
          },

            increase(item){
                    // لو stock صفر ميمفعش نزود
                    if(item.product.stock === 0) return;

                    item.quantity++;
                    item.product.stock--;
                },

                decrease(item){
                        item.quantity--;
                        item.product.stock++;

                        // لو الكمية وصلت صفر → احذف العنصر بالكامل
                        if(item.quantity === 0){
                            var num = this.cart.findIndex(s => s.product.id === item.product.id);
                            this.cart.splice(num, 1);
                        }
                    }

    }
}
Vue.createApp(myApp).mount("#App");
