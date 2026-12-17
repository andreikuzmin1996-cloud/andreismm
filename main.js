const $=s=>document.querySelector(s);
const works=[
['HUSTLE LABEL MUSIC','Корпоративный сайт','Собрать услуги лейбла, информацию о команде и артистах в одном месте, чтобы посетитель мог выбрать формат сотрудничества.','Разработал сайт с каталогом услуг и формой обращения. Подключил домен, адаптировал страницы для мобильных устройств и подготовил их к индексации.','https://hustlelabel.ru/','hustlelabel.ru'],
['Мой Серпухов','Портал городских сервисов','Дать жителям постоянный доступ к полезным инструментам, которые раньше приходилось искать в ленте сообщества.','Собрал единый каталог. С главной страницы житель может перейти к проверке квитанции, составить обращение или сообщить о проблеме. Связал сайт с ботами в MAX.','https://moi-serpuhov.ru/','moi-serpuhov.ru'],
['Программа лояльности','Реферальный сервис','Поощрять читателей за приглашения и учитывать, кто из новых подписчиков остался с сообществом.','Настроил персональные приглашения, проверку подписки и начисление баллов. Участник видит свой баланс и может выбрать вознаграждение.','https://max.ru/se14862144_bot?startapp=bonus','Открыть в MAX'],
['ИИ-приёмная','Автоматизация обращений','Помочь человеку описать городскую проблему и понять, куда направить заявление.','Разработал форму для свободного описания ситуации. Сервис подсказывает адресата, составляет текст и позволяет сохранить документ. Пользователь сам проверяет и отправляет обращение.','https://moi-serpuhov.ru/#gate','Открыть приёмную'],
['Проверка квитанций','Распознавание документов','Упростить разбор коммунальных начислений с телефона.','Создал сервис, который распознаёт текст загруженной квитанции и помогает разобраться в отдельных строках платежа. Пользователю не приходится вручную переносить данные.','https://moi-serpuhov.ru/zhkh.html','Открыть сервис'],
['Народный контроль','Сервис обратной связи','Собрать сообщения о городских проблемах и дать жителям возможность следить за опубликованными историями.','Организовал приём сообщений и редакционную проверку. После модерации истории появляются в общей ленте на сайте.','https://moi-serpuhov.ru/narodny-kontrol.html','Открыть сервис']
];
function selectProject(i){
const [title,kind,goal,result,url,caption]=works[i];
$('#project').innerHTML='<div class="label">'+kind+'</div><h3>'+title+'</h3><h4>Задача</h4><p>'+goal+'</p><h4>Что я сделал</h4><p>'+result+'</p><a class="textlink" href="'+url+'" target="_blank" rel="noopener">'+caption+'</a>';
document.querySelectorAll('#choices button').forEach((el,j)=>el.setAttribute('aria-pressed',j===i))
}
works.forEach(([title],i)=>{const b=document.createElement('button');b.textContent=title;b.setAttribute('aria-controls','project');b.onclick=()=>{selectProject(i);if(matchMedia('(max-width:800px)').matches)$('#project').scrollIntoView({block:'start'})};$('#choices').append(b)});selectProject(0);
document.querySelectorAll('details button').forEach((b,i)=>b.onclick=()=>{form.elements.goal.selectedIndex=i;location.hash='contact';if(!matchMedia('(max-width:800px)').matches)form.elements.brief.focus({preventScroll:true})});
function menu(open){$('#links').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open);$('#menu').textContent=open?'×':'☰'}
$('#menu').onclick=()=>menu(!$('#links').classList.contains('open'));$('#links').onclick=()=>menu(false);document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
const form=$('form'),brief=()=> 'Андрей, здравствуйте! Меня интересует услуга «'+form.elements.goal.value+'».\n\n'+form.elements.brief.value.trim()+'\n\nПодскажите, пожалуйста, сроки и стоимость.';
form.onsubmit=e=>{e.preventDefault();location.href='mailto:andreikuzmin1996@gmail.com?subject='+encodeURIComponent(form.elements.goal.value)+'&body='+encodeURIComponent(brief());$('#status').textContent='Если почта не открылась, скопируйте текст и отправьте его на andreikuzmin1996@gmail.com.'};
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(brief());$('#status').textContent='Текст скопирован. Отправьте его на andreikuzmin1996@gmail.com.'}catch{let field=document.createElement('textarea');field.readOnly=true;field.value=brief();$('#status').replaceChildren(field);field.select()}};
document.addEventListener('click',e=>{
  if(!e.target.closest('nav,#menu') && $('#links').classList.contains('open')) menu(false);
});
matchMedia('(max-width:800px)').addEventListener('change',()=>menu(false));
