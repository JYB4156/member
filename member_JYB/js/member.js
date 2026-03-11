function validateForm(){
    const f=document.member;
    const reg_exp=new RegExp("^(?=.*[a-zA-Z])(?=.*[0-9]).{5,10}$");
    const match=reg_exp.exec(f.id.value);
    if(match==null){
    alert("아이디는 영문자, 숫자를 포함한 5~10자리를 사용해야 합니다.");
    return false;
    }

    const reg_exp1=new RegExp("^(?=.*[a-zA-Z])(?=.*[!@#$%^*+=-])(?=.*[0-9]).{8,20}$");
    const match1=reg_exp1.exec(f.pass.value);
    if(match1==null){
    alert("비밀번호는 영문자, 숫자, 특수문자 최소 2종을 포함한 8~20자리를 사용해야 합니다."); 
    return false;
    }

    const x1=document.forms["member"]["pass"].value;
    const x2=document.forms["member"]["pass_confirm"].value;
    if (x1!=x2){
        alert("비밀번호가 일치하지 않습니다.");
        return false;
    }

    const x=document.forms["member"]["name"].value;
    if (x==null || x==""){
        alert("이름을 입력하세요.");
        return false;
    }

    const y=document.forms["member"]["tel"].value;
    if (y==null || y==""){
        alert("전화번호를 입력하세요.");
        return false;
    }

    const y1=document.forms["member"]["email"].value;
    if (y1==null || y1==""){
        alert("Email을 입력하세요.");
        return false;
    }

    const e=document.forms["member"]["address"].value;
    if (e==null || e==""){
        alert("주소를 입력하세요.");
        return false;
    }

    alert("회원가입 완료 (테스트용, PHP 없이 동작)");
    document.member.reset(); 
    return false;

}

function idcheck() {
    const btnElement
    =document.getElementById('id2');
    const html
    = '<div style="background: #707c83; border: 1px solid #fff; width: 100%; height: 100%; padding-top: 17.5px ">확인완료</div>';
    btnElement.innerHTML = html;
	alert("사용하실 수 있는 아이디입니다.");
}