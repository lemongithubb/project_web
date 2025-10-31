

const loginBt = document.getElementById('loginBt');
const signupBt = document.getElementById('signupBt');
let idInput=document.getElementById("id_input");
let pwdInput=document.getElementById("pwd_input");

loginBt.addEventListener('click',  function(){ 
    login();
})
signupBt.addEventListener('click', function(){
    //alert('회원가입 페이지 이동 구현하기');
    
})
idInput.addEventListener('keydown', function(event){
    if(event.key=='Enter'||event.key=='ArrowDown'){
        pwdInput.focus();
    }
})
pwdInput.addEventListener('keydown', function(event){
    //  switch (event.key){
    //     case 'ArrowUp':
    //          idInput.focus();
    //     case 'Enter':
    //          pwdInput.focus();
    // }
    if(event.key=='Enter'){
       login();
    }else if(event.key=='ArrowUp'){
         idInput.focus();
    }
})


function login(){
    var id=idInput.value;
    var pwd=pwdInput.value;
     //alert('로그인 클릭');
     //일단은 임의의 값으로 진행->이후에 db적용하자
     var ids=["idid"];
     var pwds=["password"];
     if(ids.includes(id)){
        var index=ids.indexOf(id)
        if(pwds[index]==pwd){
            //로그인 성공
           // window.location.replace('/home');
           window.location.href='/home';
        }else{
            alert("비밀번호가 틀렸습니다");
        }
     }else{
        alert("해당 아이디는 존재하지 않습니다.");
     }
}