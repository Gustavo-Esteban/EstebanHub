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
  selector: 'app-oficina-auto-center',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './oficina-auto-center.component.html',
  styleUrls: ['./oficina-auto-center.component.scss'],
})
export class OficinaAutoCenterComponent implements AfterViewInit, OnDestroy {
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

      var itens=['Revisão completa','Freios','Suspensão','Diagnóstico eletrônico','Ar-condicionado','Óleo e filtros','Alinhamento 3D'];
      var seq=itens.map(function(i: any){return '<span>'+i+' ///</span>';}).join('');
      (root.querySelector('#marquee-track') as any).innerHTML=seq+seq;

      var bar=(root.querySelector('.progress') as any), header=(root.querySelector('header') as any);
      function onScroll(){
        var h=document.documentElement, max=h.scrollHeight-h.clientHeight;
        bar.style.width=(max>0?(h.scrollTop/max)*100:0)+'%';
        header.classList.toggle('scrolled',h.scrollTop>40);
      }
      addEventListener('scroll',onScroll,{passive:true}); onScroll();

      var glow=(root.querySelector('.glow') as any);
      if(glow && matchMedia('(pointer:fine)').matches){
        addEventListener('pointermove',function(e: any){
          glow.style.left=e.clientX+'px'; glow.style.top=e.clientY+'px'; glow.style.opacity='1';
        },{passive:true});
      }

      if(hasGsap){
        gsap.registerPlugin(ScrollTrigger);
        gsap.to('.line-mask>span',{y:0,duration:1.15,stagger:.14,ease:'power4.out',delay:.15});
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
        root.querySelectorAll('.card').forEach(function(card: any){
          card.addEventListener('pointermove',function(e: any){
            var r=card.getBoundingClientRect();
            var x=(e.clientX-r.left)/r.width, y=(e.clientY-r.top)/r.height;
            card.style.setProperty('--mx',(x*100)+'%');
            card.style.setProperty('--my',(y*100)+'%');
            card.style.transform='perspective(900px) rotateX('+((.5-y)*7)+'deg) rotateY('+((x-.5)*9)+'deg) translateY(-4px)';
          });
          card.addEventListener('pointerleave',function(){card.style.transform='';});
        });
        root.querySelectorAll('.btn').forEach(function(btn: any){
          btn.addEventListener('pointermove',function(e: any){
            var r=btn.getBoundingClientRect();
            btn.style.transform='translate('+((e.clientX-r.left-r.width/2)*.12)+'px,'+((e.clientY-r.top-r.height/2)*.2)+'px)';
          });
          btn.addEventListener('pointerleave',function(){btn.style.transform='';});
        });
      }

      /* orçamento interativo */
      var servicos=[
        {nome:'Revisão completa',desc:'Checklist de 40+ itens com relatório fotográfico',preco:349,horas:3},
        {nome:'Troca de óleo e filtros',desc:'Óleo na especificação do fabricante',preco:229,horas:1},
        {nome:'Freios',desc:'Pastilhas e discos com medição mostrada para você',preco:289,horas:2},
        {nome:'Suspensão',desc:'Amortecedores, buchas e alinhamento',preco:449,horas:4},
        {nome:'Diagnóstico eletrônico',desc:'Scanner profissional e teste de componentes',preco:149,horas:1},
        {nome:'Ar-condicionado',desc:'Carga de gás, higienização e caça-vazamento',preco:199,horas:2}
      ];
      var selecionados={};
      var listEl=(root.querySelector('#svc-list') as any);
      function fmt(v: any){return v.toLocaleString('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0});}
      var totalAtual=0;
      function atualizarOrcamento(){
        var total=0, horas=0, nomes=[];
        servicos.forEach(function(s: any){
          if(selecionados[s.nome]){total+=s.preco;horas+=s.horas;nomes.push(s.nome);}
        });
        var totalEl=(root.querySelector('#budget-total') as any);
        var de=totalAtual, para=total, t0=performance.now();
        function tick(t: any){
          var p=Math.min((t-t0)/650,1), e=1-Math.pow(1-p,3);
          totalEl.textContent=fmt(Math.round(de+(para-de)*e));
          if(p<1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        totalAtual=total;
        var maximo=servicos.reduce(function(a,s){return a+s.preco;},0);
        var frac=maximo?total/maximo:0;
        (root.querySelector('#gauge-arc') as any).style.strokeDashoffset=String(393*(1-frac));
        (root.querySelector('#gauge-needle') as any).style.transform='rotate('+(-90+frac*180)+'deg)';
        (root.querySelector('#budget-summary') as any).textContent = nomes.length
          ? nomes.length+(nomes.length===1?' serviço':' serviços')+' · tempo estimado de '+horas+'h na oficina.'
          : 'Nenhum serviço selecionado ainda.';
        var sel=(root.querySelector('#interesse') as any);
        if(sel && nomes.length) sel.value=nomes[0];
      }
      servicos.forEach(function(s: any){
        var b=document.createElement('button');
        b.type='button'; b.className='svc'; (b as any).dataset.service=s.nome;
        b.innerHTML='<span class="box"></span><span class="info"><b>'+s.nome+'</b><span>'+s.desc+'</span></span>'+
          '<span class="val">'+fmt(s.preco)+'</span>';
        b.addEventListener('click',function(){
          selecionados[s.nome]=!selecionados[s.nome];
          b.classList.toggle('active',!!selecionados[s.nome]);
          b.querySelector('.box').textContent=selecionados[s.nome]?'✓':'';
          atualizarOrcamento();
        });
        listEl.appendChild(b);
      });
      root.querySelectorAll('.card[data-service]').forEach(function(card: any){
        card.addEventListener('click',function(){
          var nome=(card as any).dataset.service;
          var btn=listEl.querySelector('[data-service="'+nome+'"]');
          if(btn && !selecionados[nome]) btn.click();
          (root.querySelector('#orcamento') as any).scrollIntoView({behavior:'smooth'});
        });
      });
      atualizarOrcamento();

      var state: any = {day:'Amanhã',time:'09:30'};
      function syncWhen(){
        (root.querySelector('#budget-when') as any).textContent=
          state.day+' às '+state.time+' · inspeção sem compromisso';
      }
      root.querySelectorAll('[data-pick]').forEach(function(group: any){
        var key=(group as any).dataset.pick;
        group.querySelectorAll('.chip').forEach(function(chip: any){
          chip.addEventListener('click',function(){
            group.querySelectorAll('.chip').forEach(function(c: any){c.classList.remove('active');});
            chip.classList.add('active');
            state[key]=chip.textContent.trim();
            syncWhen();
          });
        });
      });
      syncWhen();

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
