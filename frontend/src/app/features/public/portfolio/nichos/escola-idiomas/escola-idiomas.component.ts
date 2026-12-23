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
  selector: 'app-escola-idiomas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './escola-idiomas.component.html',
  styleUrls: ['./escola-idiomas.component.scss'],
})
export class EscolaIdiomasComponent implements AfterViewInit, OnDestroy {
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

      var itens=['Hello!','¡Hola!','Bonjour!','Ciao!','Hallo!','Olá!'];
      var seq=itens.map(function(i: any){return '<span>'+i+' ✦</span>';}).join('');
      (root.querySelector('#marquee-track') as any).innerHTML=seq+seq+seq;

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
        gsap.to('.line-mask>span',{y:0,duration:1.15,stagger:.16,ease:'power4.out',delay:.15});
        gsap.from('.sticker',{scale:0,opacity:0,duration:.7,stagger:.14,ease:'back.out(2.2)',delay:.8});
        gsap.to('.sticker',{y:-12,duration:2.4,yoyo:true,repeat:-1,ease:'sine.inOut',stagger:.3,delay:1.6});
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
            card.style.transform='perspective(950px) rotateX('+((.5-y)*6)+'deg) rotateY('+((x-.5)*8)+'deg) translateY(-4px)';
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

      /* teste de nível */
      var perguntas=[
        {q:'Choose the correct sentence:',
         opts:['She don\'t like coffee.','She doesn\'t likes coffee.','She doesn\'t like coffee.','She not like coffee.'], certa:2},
        {q:'Yesterday, we ___ to the beach.',
         opts:['go','went','gone','goes'], certa:1},
        {q:'I have lived here ___ 2019.',
         opts:['for','from','since','until'], certa:2},
        {q:'If I ___ more time, I would travel more.',
         opts:['have','had','will have','am having'], certa:1}
      ];
      var niveis=[
        {lvl:'A1', titulo:'Todo mundo começa daqui!',
         texto:'Você está no ponto de partida ideal: com conversação guiada desde o dia 1, o básico vira frase completa rapidinho. Estimativa ilustrativa — a aula experimental confirma seu nível.'},
        {lvl:'A2', titulo:'Você já tem base!',
         texto:'Dá para montar frases e se virar em situações simples. O próximo passo é ganhar ritmo de conversa sem traduzir na cabeça. Estimativa ilustrativa — a aula experimental confirma seu nível.'},
        {lvl:'B1', titulo:'Você já se vira!',
         texto:'Você entende e se comunica no dia a dia. Agora é destravar a fluência e ampliar vocabulário para trabalho e viagem. Estimativa ilustrativa — a aula experimental confirma seu nível.'},
        {lvl:'B2', titulo:'Quase lá, fluência à vista!',
         texto:'Você domina estruturas avançadas. Com conversação frequente e feedback fino, a fluência natural vem rápido. Estimativa ilustrativa — a aula experimental confirma seu nível.'}
      ];
      var step=0, acertos=0;
      var qEl=(root.querySelector('#quiz-q') as any), optsEl=(root.querySelector('#quiz-opts') as any),
          barEl=(root.querySelector('#quiz-bar-fill') as any), bodyEl=(root.querySelector('#quiz-body') as any),
          resEl=(root.querySelector('#quiz-result') as any), stepEl=(root.querySelector('#quiz-step') as any);
      function renderQuiz(){
        stepEl.textContent='Question '+(step+1)+' of '+perguntas.length;
        barEl.style.width=(step/perguntas.length*100+10)+'%';
        qEl.textContent=perguntas[step].q;
        optsEl.innerHTML='';
        perguntas[step].opts.forEach(function(op,i){
          var b=document.createElement('button');
          b.className='quiz-opt'; b.type='button'; b.textContent=op;
          b.addEventListener('click',function(){
            if(i===perguntas[step].certa) acertos++;
            step++;
            if(step<perguntas.length){
              if(hasGsap) gsap.fromTo(bodyEl,{opacity:0,x:36},{opacity:1,x:0,duration:.5,ease:'power2.out'});
              renderQuiz();
            }else{
              var n=niveis[Math.max(0,Math.min(3,acertos-1))];
              if(acertos===0) n=niveis[0];
              stepEl.textContent='Result';
              barEl.style.width='100%';
              bodyEl.style.display='none';
              resEl.style.display='block';
              (root.querySelector('#quiz-badge') as any).textContent=n.lvl;
              (root.querySelector('#quiz-title') as any).textContent=n.titulo;
              (root.querySelector('#quiz-resumo') as any).textContent=
                'Você acertou '+acertos+' de '+perguntas.length+'. '+n.texto;
              root.querySelectorAll('#levels span').forEach(function(s: any){
                s.classList.toggle('on',(s as any).dataset.lvl===n.lvl);
              });
              if(hasGsap) gsap.fromTo(resEl,{opacity:0,y:30},{opacity:1,y:0,duration:.7,ease:'power3.out'});
            }
          });
          optsEl.appendChild(b);
        });
      }
      renderQuiz();

      /* toggle de planos */
      root.querySelectorAll('#plan-toggle button').forEach(function(btn: any){
        btn.addEventListener('click',function(){
          root.querySelectorAll('#plan-toggle button').forEach(function(b: any){b.classList.remove('active');});
          btn.classList.add('active');
          var mode=(btn as any).dataset.mode;
          root.querySelectorAll('.plan .price').forEach(function(p: any){
            p.textContent=p.dataset[mode];
            if(hasGsap) gsap.fromTo(p,{y:14,opacity:0},{y:0,opacity:1,duration:.45,ease:'power2.out'});
          });
          root.querySelectorAll('.plan .per').forEach(function(p: any){
            p.textContent=mode==='semestral'?'por mês, no plano semestral':'por mês';
          });
        });
      });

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
