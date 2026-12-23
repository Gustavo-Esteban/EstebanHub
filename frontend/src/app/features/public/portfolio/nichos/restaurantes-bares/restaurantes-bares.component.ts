// @ts-nocheck -- demo portada de HTML puro, com tipagem solta; isolada do resto do app.
import { AfterViewInit, Component, ElementRef, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Landing page demonstrativa premium para portfólio (EstebanHub),
 * com identidade própria deste nicho.
 * Requer: npm install gsap
 * Assets em src/assets/portfolio/ (imagens e vídeos do pacote).
 * Marca fictícia. Ao usar para um cliente, troque o href do botão
 * flutuante pelo WhatsApp real (https://wa.me/55DDDNUMERO).
 */
@Component({
  selector: 'app-restaurantes-bares',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './restaurantes-bares.component.html',
  styleUrls: ['./restaurantes-bares.component.scss'],
})
export class RestaurantesBaresComponent implements AfterViewInit, OnDestroy {
  nome = '';
  whats = '';
  interesse = '';
  mensagem = '';
  enviado = false;

  constructor(private host: ElementRef<HTMLElement>) {}

  enviar(): void {
    // Demonstração: conecte aqui ao WhatsApp/CRM do cliente.
    this.enviado = true;
  }

  ngAfterViewInit(): void {
    const root = this.host.nativeElement as HTMLElement;

      const hasGsap = true;
      if(!hasGsap) root.classList.add('no-gsap');

      var itens=['Parrilla acesa toda noite','Menu degustação em 4 tempos','Balcão do chef','Drinks autorais','Salão para eventos'];
      var seq=itens.map(function(i: any){return '<span>'+i+' <b>✦</b></span>';}).join('');
      (root.querySelector('#marquee-track') as any).innerHTML=seq+seq;

      /* brasas subindo no hero */
      var embers=(root.querySelector('#embers') as any);
      if(embers && !matchMedia('(prefers-reduced-motion: reduce)').matches){
        for(var i=0;i<26;i++){
          var s=document.createElement('i');
          var size=2+Math.random()*4;
          s.style.width=size+'px'; s.style.height=size+'px';
          s.style.left=(Math.random()*100)+'%';
          s.style.animationDuration=(5+Math.random()*7)+'s';
          s.style.animationDelay=(Math.random()*8)+'s';
          embers.appendChild(s);
        }
      }

      var bar=(root.querySelector('.progress') as any), header=(root.querySelector('header') as any);
      function onScroll(){
        var h=document.documentElement, max=h.scrollHeight-h.clientHeight;
        bar.style.width=(max>0?(h.scrollTop/max)*100:0)+'%';
        header.classList.toggle('scrolled',h.scrollTop>40);
      }
      addEventListener('scroll',onScroll,{passive:true}); onScroll();

      var glow=(root.querySelector('#glow') as any);
      if(glow && matchMedia('(pointer:fine)').matches){
        addEventListener('pointermove',function(e: any){
          glow.style.left=e.clientX+'px'; glow.style.top=e.clientY+'px'; glow.style.opacity='1';
        },{passive:true});
      }

      if(hasGsap){
        gsap.registerPlugin(ScrollTrigger);
        gsap.to('.line-mask>span',{y:0,duration:1.15,stagger:.14,ease:'power4.out',delay:.15});
        gsap.from('.hero p.lead,.hero-ctas',{y:36,opacity:0,duration:1,stagger:.15,ease:'power3.out',delay:.7});
        gsap.from('.hero-bar div',{y:30,opacity:0,duration:.9,stagger:.1,ease:'power3.out',delay:.95});
        gsap.to('.hero-media',{yPercent:15,ease:'none',
          scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
        root.querySelectorAll('[data-reveal]').forEach(function(el: any){
          gsap.to(el,{opacity:1,y:0,duration:1,ease:'power3.out',
            scrollTrigger:{trigger:el,start:'top 87%'}});
        });
      }else{
        var io=new IntersectionObserver(function(es: any){
          es.forEach(function(en: any){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});
        },{threshold:.12});
        root.querySelectorAll('[data-reveal]').forEach(function(el: any){io.observe(el);});
      }

      root.querySelectorAll('[data-count]').forEach(function(el: any){
        var target=parseFloat((el as any).dataset.count), suffix=(el as any).dataset.suffix||'', started=false;
        function run(){
          if(started) return; started=true;
          var t0=performance.now();
          function tick(t: any){
            var p=Math.min((t-t0)/1600,1), e=1-Math.pow(1-p,3);
            el.textContent=Math.round(target*e).toLocaleString('pt-BR')+suffix;
            if(p<1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
        }
        new IntersectionObserver(function(es,o){
          if(es[0].isIntersecting){run();o.disconnect();}
        },{threshold:.4}).observe(el);
      });

      if(matchMedia('(pointer:fine)').matches){
        root.querySelectorAll('.card,.dish').forEach(function(card: any){
          card.addEventListener('pointermove',function(e: any){
            var r=card.getBoundingClientRect();
            var x=(e.clientX-r.left)/r.width, y=(e.clientY-r.top)/r.height;
            card.style.setProperty('--mx',(x*100)+'%');
            card.style.setProperty('--my',(y*100)+'%');
            if(card.classList.contains('card')){
              card.style.transform='perspective(900px) rotateX('+((.5-y)*7)+'deg) rotateY('+((x-.5)*9)+'deg) translateY(-4px)';
            }
          });
          card.addEventListener('pointerleave',function(){card.style.transform='';});
        });
        root.querySelectorAll('.btn').forEach(function(btn: any){
          btn.addEventListener('pointermove',function(e: any){
            var r=btn.getBoundingClientRect();
            btn.style.transform='translate('+((e.clientX-r.left-r.width/2)*.13)+'px,'+((e.clientY-r.top-r.height/2)*.22)+'px)';
          });
          btn.addEventListener('pointerleave',function(){btn.style.transform='';});
        });
      }

      /* cardápio interativo + seleção */
      function fmt(v: any){return v.toLocaleString('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0});}
      var cardapio={
        'Entradas':[
          {nome:'Provoleta na brasa',desc:'Queijo provolone derretido na chapa, orégano fresco e pão de fermentação natural.',preco:42,tag:'Da casa'},
          {nome:'Empanadas de costela',desc:'Massa crocante, costela desfiada por 8 horas e chimichurri suave.',preco:38},
          {nome:'Cogumelos defumados',desc:'Mix de cogumelos na brasa, manteiga de ervas e farofa crocante.',preco:44,tag:'Vegetariano'}
        ],
        'Pratos':[
          {nome:'Ancho na parrilla',desc:'Corte nobre de 400g, ponto da casa, legumes na brasa e chimichurri.',preco:118,tag:'Assinatura'},
          {nome:'Costela janela 8 horas',desc:'Costela bovina assada lentamente, mandioca cremosa e vinagrete de pimenta.',preco:96},
          {nome:'Peixe do dia na brasa',desc:'Filé grelhado na lenha, arroz de coco queimado e manteiga de limão.',preco:88},
          {nome:'Risoto de cogumelos defumados',desc:'Arroz arbóreo, cogumelos da brasa, parmesão curado e azeite trufado.',preco:74,tag:'Vegetariano'}
        ],
        'Drinks':[
          {nome:'Brasa defumada',desc:'Bourbon, mel defumado, limão siciliano e fumaça de alecrim.',preco:39,tag:'Autoral'},
          {nome:'Caipirinha de caju e pimenta',desc:'Cachaça artesanal, caju fresco e toque de pimenta dedo-de-moça.',preco:32},
          {nome:'Tônica da casa sem álcool',desc:'Xarope de ervas, tônica artesanal e laranja queimada.',preco:22}
        ],
        'Sobremesas':[
          {nome:'Banana na brasa com doce de leite',desc:'Banana caramelizada na lenha, doce de leite e sorvete de creme.',preco:29,tag:'Da casa'},
          {nome:'Brownie de chocolate e café',desc:'Brownie morno, calda de café e flor de sal.',preco:27},
          {nome:'Pudim defumado',desc:'Pudim de leite com leve toque de fumaça e caramelo salgado.',preco:25}
        ]
      };
      var selecao=[];
      var tabsEl=(root.querySelector('#menu-tabs') as any), listEl=(root.querySelector('#menu-list') as any);
      function renderSelecao(){
        var box=(root.querySelector('#sel-items') as any);
        var total=selecao.reduce(function(s,i){return s+i.preco;},0);
        (root.querySelector('#sel-total') as any).textContent=fmt(total);
        (root.querySelector('#sum-selection') as any).textContent=
          selecao.length?selecao.length+(selecao.length>1?' itens':' item')+' · '+fmt(total):'Nenhum item ainda';
        if(!selecao.length){
          box.innerHTML='<div class="sel-empty">Nada por aqui ainda.<br>Adicione um prato para começar.</div>';
          return;
        }
        box.innerHTML='';
        selecao.forEach(function(item,idx){
          var row=document.createElement('div');
          row.className='sel-item';
          row.innerHTML='<div><b>'+item.nome+'</b><span>'+fmt(item.preco)+'</span></div>';
          var rm=document.createElement('button');
          rm.className='rm'; rm.type='button'; rm.textContent='×'; rm.title='Remover';
          rm.addEventListener('click',function(){selecao.splice(idx,1);renderSelecao();});
          row.appendChild(rm);
          box.appendChild(row);
        });
      }
      function renderMenu(categoria: any){
        listEl.innerHTML='';
        cardapio[categoria].forEach(function(item: any){
          var el=document.createElement('article');
          el.className='dish';
          el.innerHTML='<div><h3>'+item.nome+(item.tag?'<span class="tag">'+item.tag+'</span>':'')+
            '</h3><p>'+item.desc+'</p></div>'+
            '<div class="side"><span class="price">'+fmt(item.preco)+'</span></div>';
          var btn=document.createElement('button');
          btn.className='add-btn'; btn.type='button'; btn.textContent='+ Adicionar';
          btn.addEventListener('click',function(){
            selecao.push(item);
            renderSelecao();
            btn.textContent='✓ Adicionado';
            setTimeout(function(){btn.textContent='+ Adicionar';},1200);
            if(hasGsap) gsap.fromTo('.selection',{scale:.985},{scale:1,duration:.45,ease:'elastic.out(1,.55)'});
          });
          el.querySelector('.side').appendChild(btn);
          listEl.appendChild(el);
        });
        if(hasGsap) gsap.fromTo('#menu-list .dish',{opacity:0,y:26},{opacity:1,y:0,duration:.6,stagger:.08,ease:'power3.out'});
      }
      Object.keys(cardapio).forEach(function(cat,i){
        var b=document.createElement('button');
        b.className='tab'+(i===1?' active':''); b.type='button'; b.textContent=cat;
        b.addEventListener('click',function(){
          tabsEl.querySelectorAll('.tab').forEach(function(t: any){t.classList.remove('active');});
          b.classList.add('active');
          renderMenu(cat);
        });
        tabsEl.appendChild(b);
      });
      renderMenu('Pratos');
      renderSelecao();

      /* reserva interativa */
      var state: any = {people:'4 pessoas',day:'Hoje',time:'20:00'};
      function syncSummary(){
        (root.querySelector('#sum-people') as any).textContent=state.people;
        (root.querySelector('#sum-day') as any).textContent=state.day;
        (root.querySelector('#sum-time') as any).textContent=state.time;
      }
      root.querySelectorAll('[data-pick]').forEach(function(group: any){
        var key=(group as any).dataset.pick;
        group.querySelectorAll('.chip').forEach(function(chip: any){
          chip.addEventListener('click',function(){
            group.querySelectorAll('.chip').forEach(function(c: any){c.classList.remove('active');});
            chip.classList.add('active');
            state[key]=chip.textContent.trim();
            syncSummary();
            if(hasGsap) gsap.fromTo('.summary',{scale:.99},{scale:1,duration:.4,ease:'power2.out'});
          });
        });
      });
      syncSummary();

      root.querySelectorAll('form[data-lead]').forEach(function(form: any){
        form.addEventListener('submit',function(e: any){
          e.preventDefault();
          form.querySelector('.form-fields').style.display='none';
          form.querySelector('.success').style.display='block';
        });
      });
  }

  ngOnDestroy(): void {
    ScrollTrigger.getAll().forEach((t) => t.kill());
  }
}
