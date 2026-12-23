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
  selector: 'app-imobiliaria-alto-padrao',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './imobiliaria-alto-padrao.component.html',
  styleUrls: ['./imobiliaria-alto-padrao.component.scss'],
})
export class ImobiliariaAltoPadraoComponent implements AfterViewInit, OnDestroy {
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

      var bar=(root.querySelector('.progress') as any), header=(root.querySelector('header') as any);
      function onScroll(){
        var h=document.documentElement, max=h.scrollHeight-h.clientHeight;
        bar.style.width=(max>0?(h.scrollTop/max)*100:0)+'%';
        header.classList.toggle('scrolled',h.scrollTop>40);
      }
      addEventListener('scroll',onScroll,{passive:true}); onScroll();

      if(hasGsap){
        gsap.registerPlugin(ScrollTrigger);
        gsap.from('.hero h1 span',{y:120,opacity:0,duration:1.2,stagger:.16,ease:'power4.out',delay:.1});
        gsap.from('.hero .lead,.hero-ctas',{y:36,opacity:0,duration:1,stagger:.15,ease:'power3.out',delay:.7});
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

      /* barras de distância */
      var distIO=new IntersectionObserver(function(es: any){
        es.forEach(function(en: any){
          if(en.isIntersecting){
            en.target.querySelectorAll('.fill').forEach(function(f: any){f.style.width=(f as any).dataset.w+'%';});
            distIO.unobserve(en.target);
          }
        });
      },{threshold:.3});
      root.querySelectorAll('.loc-grid').forEach(function(el: any){distIO.observe(el);});

      /* torre interativa */
      var vendidos: any = {7:true,11:true,15:true,21:true};
      var floorsEl=(root.querySelector('#floors') as any);
      function infoAndar(n: any){
        if(n<=9) return {plan:'Essencial · 128 m²',sun:'Leste · sol da manhã',
          desc:'Perto do verde do térreo, com a copa das árvores na janela e o lazer a poucos passos.',
          title:'Verde na janela',pos:'50% 88%',filter:'brightness(1.05)'};
        if(n<=16) return {plan:'Conforto · 164 m²',sun:'Oeste · pôr do sol',
          desc:'Altura equilibrada: vista aberta do bairro, luz dourada no fim do dia e silêncio à noite.',
          title:'Luz dourada',pos:'62% 55%',filter:'none'};
        if(n<=21) return {plan:'Conforto · 164 m²',sun:'Oeste · pôr do sol',
          desc:'Acima da copa das árvores, com o pôr do sol entrando pela varanda gourmet e silêncio de verdade.',
          title:'Cidade aos seus pés',pos:'70% 32%',filter:'saturate(1.12)'};
        return {plan:'Amplitude · 210 m²',sun:'Oeste · vista panorâmica',
          desc:'Os andares mais altos da torre: horizonte inteiro, hall privativo e a sensação de cobertura.',
          title:'Horizonte inteiro',pos:'78% 12%',filter:'saturate(1.2) brightness(1.04)'};
      }
      function selecionarAndar(n: any, btn: any){
        root.querySelectorAll('.floor').forEach(function(f: any){f.classList.remove('active');});
        if(btn) btn.classList.add('active');
        var info=infoAndar(n);
        (root.querySelector('#floor-num') as any).textContent=n+'º';
        (root.querySelector('#floor-desc') as any).textContent=info.desc;
        (root.querySelector('#floor-plan') as any).textContent=info.plan;
        (root.querySelector('#floor-sun') as any).textContent=info.sun;
        (root.querySelector('#floor-status') as any).textContent=vendidos[n]?'Esgotado neste andar':'Unidades disponíveis';
        (root.querySelector('#view-label') as any).textContent='Vista do '+n+'º andar';
        (root.querySelector('#view-title') as any).textContent=info.title;
        var img=(root.querySelector('#tower-img') as any);
        img.style.objectPosition=info.pos;
        img.style.filter=info.filter;
        if(hasGsap) gsap.fromTo('.floor-info',{opacity:.4,y:12},{opacity:1,y:0,duration:.5,ease:'power2.out'});
      }
      for(var n=5;n<=24;n++){
        (function(n: any){
          var b=document.createElement('button');
          b.type='button';
          b.className='floor'+(vendidos[n]?' sold':'')+(n===18?' active':'');
          b.textContent=n+'º';
          b.title=vendidos[n]?'Esgotado':'Ver o '+n+'º andar';
          b.addEventListener('click',function(){selecionarAndar(n,b);});
          floorsEl.appendChild(b);
        })(n);
      }

      /* plantas */
      var plantas=[
        {nome:'Essencial',area:'128 m² · 3 suítes',
         itens:['Living integrado à varanda','Cozinha ampla com despensa','2 vagas de garagem','Depósito privativo']},
        {nome:'Conforto',area:'164 m² · 3 suítes + office',
         itens:['Suíte master com closet','Home office dedicado','Varanda gourmet com churrasqueira','3 vagas de garagem']},
        {nome:'Amplitude',area:'210 m² · 4 suítes',
         itens:['Planta flexível, até 4 suítes','Living para 3 ambientes','Hall privativo','3 vagas + depósito']}
      ];
      var tabsEl=(root.querySelector('#planta-tabs') as any);
      function selecionarPlanta(i: any, btn: any){
        tabsEl.querySelectorAll('.tab').forEach(function(t: any){t.classList.remove('active');});
        if(btn) btn.classList.add('active');
        var d=plantas[i];
        (root.querySelector('#planta-nome') as any).textContent=d.nome;
        (root.querySelector('#planta-area') as any).textContent=d.area;
        (root.querySelector('#planta-lista') as any).innerHTML=d.itens.map(function(x: any){return '<li>'+x+'</li>';}).join('');
        if(hasGsap) gsap.fromTo('.planta-panel',{opacity:.35,y:14},{opacity:1,y:0,duration:.55,ease:'power2.out'});
      }
      plantas.forEach(function(d,i){
        var b=document.createElement('button');
        b.type='button';
        b.className='tab'+(i===1?' active':'');
        b.textContent=d.nome+' · '+d.area.split('·')[0].trim();
        b.addEventListener('click',function(){selecionarPlanta(i,b);});
        tabsEl.appendChild(b);
      });
      selecionarPlanta(1,null);

      /* simulador */
      function fmt(v: any){return v.toLocaleString('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0});}
      var inValor=(root.querySelector('#in-valor') as any),
          inEntrada=(root.querySelector('#in-entrada') as any),
          inPrazo=(root.querySelector('#in-prazo') as any);
      function fillRange(input: any){
        input.style.setProperty('--fill',((input.value-input.min)/(input.max-input.min)*100)+'%');
      }
      function simular(){
        [inValor,inEntrada,inPrazo].forEach(fillRange);
        var valor=+inValor.value,pct=+inEntrada.value,anos=+inPrazo.value;
        var entrada=valor*pct/100,financiado=valor-entrada,meses=anos*12;
        var taxa=Math.pow(1.105,1/12)-1;
        var parcela=financiado*taxa/(1-Math.pow(1+taxa,-meses));
        (root.querySelector('#out-valor') as any).textContent=fmt(valor);
        (root.querySelector('#out-entrada') as any).textContent=pct+'% ('+fmt(entrada)+')';
        (root.querySelector('#out-prazo') as any).textContent=anos+' anos';
        (root.querySelector('#out-parcela') as any).textContent=fmt(parcela)+'/mês';
        (root.querySelector('#out-resumo') as any).textContent='Financiando '+fmt(financiado)+' em '+meses+' meses.';
        (root.querySelector('#bar-entrada') as any).style.height=Math.max(14,pct*1.15)+'px';
        (root.querySelector('#bar-financiado') as any).style.height=Math.max(14,(100-pct)*1.15)+'px';
      }
      [inValor,inEntrada,inPrazo].forEach(function(i: any){i.addEventListener('input',simular);});
      simular();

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
