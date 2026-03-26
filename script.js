let foods = {
    plainBurger:{
        name:'GAMBURGER',
        price:10000,
        amount:0,
        kcall:400,
        get All_sum(){
            return this.price * this.amount
        },
        get all_kcall(){
            return this.kcall * this.amount
        }
    },
    freshBurger:{
        name:'GAMBURGER FRESH',
        price:20500,
        amount:0,
        kcall:700,
        get All_sum(){
            return this.price * this.amount
        },
        get all_kcall(){
            return this.kcall * this.amount
        }
    },
    freshCombo:{
        name:'FRESh COMBO',
        price:31900,
        amount:0,
        kcall:1000,
        get All_sum(){
            return this.price * this.amount
        },
        get all_kcall(){
            return this.kcall * this.amount
        }
    }
}

let btn =[...document.querySelectorAll('.main__product-btn')]
// console.log(btn);

for(let i=0; i<btn.length;i++){
    btn[i].addEventListener('click',function(e){
        // console.log(this.closest('main__product'),getAttribute('id'));
        preparty(this)
        
    })
}
function preparty(item){
    let parent = item.closest('.main__product')
    let parentId = parent.getAttribute('id')
    let symbol = item.getAttribute('data-symbol')

    let productNum = parent.querySelector('.main__product-num')
    let productPrice = parent.querySelector('.main__product-price span')
    let productkcall = parent.querySelector('.main__product-kcall span')

    let count = foods[parentId].amount

    if (symbol == '+') {
        count++
    } else if (symbol == '-' && count > 0) {
        count--
    }

    foods[parentId].amount = count
    productNum.textContent = count
    productPrice.textContent = foods[parentId].All_sum
    productkcall.textContent = foods[parentId].all_kcall
}

let a = 0

function timer(){
    a++
    console.log(a);
    document.querySelector('.header__timer-extra').textContent = a;
    
    if(a < 80){
        setTimeout(timer, 100)
    }else if(a < 90){
        setTimeout(timer, 400)
    }else if(a < 95){
        setTimeout(timer, 700)
    }else if(a < 100){
        setTimeout(timer, 1000)
    }
}

timer()

