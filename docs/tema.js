// Visual do app: ícones e cores
(()=>{
const css=document.createElement('style');
css.textContent=`
body{font-family:system-ui,sans-serif}
h1{background:linear-gradient(135deg,#2447b8,#5b36b0);color:#fff;border-radius:16px;padding:22px 18px;margin:0 0 12px;font-size:1.5rem}
h2{font-size:1.15rem;margin:22px 4px 6px}
button{border:0;border-radius:999px;padding:10px 16px;background:var(--card);box-shadow:0 1px 4px #0003;cursor:pointer}
button:active{transform:scale(.97)}
input,textarea,select{border:1px solid #8886;border-radius:12px;padding:12px}
.c{border-radius:14px;padding:16px;box-shadow:0 2px 8px #0002;cursor:pointer}
.fab{background:linear-gradient(135deg,#2447b8,#5b36b0);color:#fff;padding:0;box-shadow:0 4px 12px #0006}
progress{height:10px;margin-top:8px}
details{background:var(--card);border-radius:14px;padding:14px;margin:10px 0}
body.login{padding-top:12vh;text-align:center}
body.login button{width:100%;background:#2447b8;color:#fff;margin-top:12px}`;
document.head.append(css);
const icones={'Entrar':'🔐','Configurações':'⚙️','Voltar':'⬅️','Atualizar aplicativo':'🔄','Alterar senha':'🔑','Criar novo usuário':'👤','Sair':'🚪','Renomear':'✏️','Excluir':'🗑️','Adicionar tópico':'➕','Mostrar ocultos':'👁️','Esconder ocultos':'🙈','Identificar tópicos':'🔎','Salvar tópicos':'💾','Editar tópico':'✏️','Editar matéria':'📘','Ocultar':'🙈','Reexibir':'👁️','Salvar anotação':'💾','Editar':'✏️'};
const tipos={'Comentário':'💬','Texto':'📝','Link':'🔗','Foto':'🖼️','PDF':'📄'};
const area=document.getElementById('m');
const por=(el,i)=>{if(i&&el&&!el.dataset.i){el.dataset.i=1;el.prepend(i+' ')}};
function enfeitar(){
 document.body.classList.toggle('login',!!document.getElementById('p'));
 area.querySelectorAll('button').forEach(b=>por(b,icones[b.textContent]));
 area.querySelectorAll('.c > b').forEach(b=>por(b,tipos[b.textContent]||'🎯'));
 area.querySelectorAll('h1').forEach(h=>por(h,'📚'));
 if(V[0]==='c')area.querySelectorAll('h2').forEach(h=>por(h,'📘'));
 area.querySelectorAll('summary').forEach(s=>por(s,'📄'));
}
new MutationObserver(enfeitar).observe(area,{childList:true});
enfeitar();
})();
