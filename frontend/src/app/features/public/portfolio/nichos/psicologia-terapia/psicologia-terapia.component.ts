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
  selector: 'app-psicologia-terapia',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './psicologia-terapia.component.html',
  styleUrls: ['./psicologia-terapia.component.scss'],
})
export class PsicologiaTerapiaComponent implements AfterViewInit, OnDestroy {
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

      var itens=['Acolhimento','Escuta sem julgamento','Sigilo profissional','Online e presencial','No seu ritmo','Primeira conversa leve'];
      var seq=itens.map(function(i: any){return '<span>'+i+' <b>✿</b></span>';}).join('');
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
        gsap.to('.line-mask>span',{y:0,duration:1.15,stagger:.15,ease:'power4.out',delay:.15});
        gsap.from('.hero .lead,.hero-ctas',{y:36,opacity:0,duration:1,stagger:.15,ease:'power3.out',delay:.75});
        gsap.from('.hero-bar div',{y:30,opacity:0,duration:.9,stagger:.1,ease:'power3.out',delay:1});
        gsap.to('.hero-media',{yPercent:15,ease:'none',
          scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
        gsap.to('.arch-img img',{yPercent:-8,ease:'none',
          scrollTrigger:{trigger:'.arch-img',start:'top bottom',end:'bottom top',scrub:true}});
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
            card.style.transform='perspective(900px) rotateX('+((.5-y)*6)+'deg) rotateY('+((x-.5)*8)+'deg) translateY(-4px)';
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

      /* acolhimento gentil (sem diagnóstico) */
      var perguntas=[
        {q:'Como você tem se sentido nas últimas semanas?',
         opts:['Sobrecarregado(a), sem pausa','Ansioso(a) na maior parte do tempo','Triste ou sem energia','Bem, mas quero me conhecer melhor']},
        {q:'O que mais tem pesado para você?',
         opts:['Trabalho e pressão','Relacionamentos','Uma perda ou mudança','Cobrança comigo mesmo(a)']},
        {q:'Você já fez terapia antes?',
         opts:['Nunca fiz, seria a primeira vez','Já fiz e quero retomar','Faço atualmente e quero trocar','Prefiro contar na conversa']}
      ];
      var step=0, respostas=[];
      var qEl=(root.querySelector('#quiz-q') as any), optsEl=(root.querySelector('#quiz-opts') as any),
          barEl=(root.querySelector('#quiz-bar-fill') as any), bodyEl=(root.querySelector('#quiz-body') as any),
          resEl=(root.querySelector('#quiz-result') as any), stepEl=(root.querySelector('#quiz-step') as any);
      function renderQuiz(){
        stepEl.textContent='Pergunta '+(step+1)+' de '+perguntas.length;
        barEl.style.width=((step)/perguntas.length*100+8)+'%';
        qEl.textContent=perguntas[step].q;
        optsEl.innerHTML='';
        perguntas[step].opts.forEach(function(op: any){
          var b=document.createElement('button');
          b.className='quiz-opt'; b.type='button'; b.textContent=op;
          b.addEventListener('click',function(){
            respostas.push(op); step++;
            if(step<perguntas.length){
              if(hasGsap) gsap.fromTo(bodyEl,{opacity:0,x:36},{opacity:1,x:0,duration:.5,ease:'power2.out'});
              renderQuiz();
            }else{
              stepEl.textContent='Acolhimento concluído';
              barEl.style.width='100%';
              bodyEl.style.display='none';
              resEl.style.display='block';
              (root.querySelector('#quiz-resumo') as any).textContent=
                'Você contou que tem se sentido assim: "'+respostas[0].toLowerCase()+'", e que o que mais pesa é '+
                respostas[1].toLowerCase()+'. Isso já é um começo importante. Na primeira conversa, a gente '+
                'olha para isso com calma, sem rótulos e sem pressa de resolver tudo de uma vez.';
              if(hasGsap) gsap.fromTo(resEl,{opacity:0,y:30},{opacity:1,y:0,duration:.7,ease:'power3.out'});
            }
          });
          optsEl.appendChild(b);
        });
      }
      renderQuiz();

      var state: any = {formato:'Online',horario:'Tarde'};
      function syncWhen(){
        (root.querySelector('#quiz-when') as any).textContent=
          'Primeira conversa '+state.formato.toLowerCase()+', no período da '+state.horario.toLowerCase()+'.';
        var sel=(root.querySelector('#interesse') as any);
        if(sel) sel.value=state.formato;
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
