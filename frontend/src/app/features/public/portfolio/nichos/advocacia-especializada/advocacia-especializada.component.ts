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
  selector: 'app-advocacia-especializada',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './advocacia-especializada.component.html',
  styleUrls: ['./advocacia-especializada.component.scss'],
})
export class AdvocaciaEspecializadaComponent implements AfterViewInit, OnDestroy {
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

      /* marquee */
      var itens=['Aposentadorias','Auxílio-doença','Pensão por morte','Revisão de benefício','BPC / LOAS','Planejamento previdenciário'];
      var seq=itens.map(function(i: any){return '<span>'+i+' <b>§</b></span>';}).join('');
      (root.querySelector('#marquee-track') as any).innerHTML=seq+seq;

      /* progresso + header */
      var bar=(root.querySelector('.progress') as any), header=(root.querySelector('header') as any);
      function onScroll(){
        var h=document.documentElement, max=h.scrollHeight-h.clientHeight;
        bar.style.width=(max>0?(h.scrollTop/max)*100:0)+'%';
        header.classList.toggle('scrolled',h.scrollTop>40);
      }
      addEventListener('scroll',onScroll,{passive:true}); onScroll();

      /* glow seguindo o mouse */
      var glow=(root.querySelector('.glow') as any);
      if(glow && matchMedia('(pointer:fine)').matches){
        addEventListener('pointermove',function(e: any){
          glow.style.left=e.clientX+'px';
          glow.style.top=e.clientY+'px';
          glow.style.opacity='1';
        },{passive:true});
      }

      /* contadores da faixa do hero */
      root.querySelectorAll('[data-count]').forEach(function(el: any){
        var target=parseFloat((el as any).dataset.count), started=false;
        function run(){
          if(started) return; started=true;
          var t0=performance.now();
          function tick(t: any){
            var p=Math.min((t-t0)/1500,1), e=1-Math.pow(1-p,3);
            el.textContent=Math.round(target*e);
            if(p<1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
        }
        new IntersectionObserver(function(es,o){
          if(es[0].isIntersecting){run();o.disconnect();}
        },{threshold:.4}).observe(el);
      });

      if(hasGsap){
        gsap.registerPlugin(ScrollTrigger);
        gsap.to('.hero h1 .line>span',{y:0,duration:1.2,stagger:.15,ease:'power4.out',delay:.15});
        gsap.from('.hero .lead,.hero-ctas',{y:38,opacity:0,duration:1,stagger:.16,ease:'power3.out',delay:.75});
        gsap.from('.hero-bar div',{y:32,opacity:0,duration:.9,stagger:.1,ease:'power3.out',delay:1});
        gsap.from('.hero-card',{y:56,opacity:0,rotate:2,duration:1.2,ease:'power3.out',delay:1.05});
        gsap.from('.hero-card .stamp',{scale:2.4,opacity:0,rotate:18,duration:.5,ease:'power4.in',delay:1.75});
        gsap.to('.hero-media',{yPercent:15,ease:'none',
          scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
        gsap.to('#timeline-fill',{height:'100%',ease:'none',
          scrollTrigger:{trigger:'#timeline',start:'top 72%',end:'bottom 55%',scrub:true}});
        root.querySelectorAll('[data-reveal]').forEach(function(el: any){
          gsap.to(el,{opacity:1,y:0,duration:1,ease:'power3.out',
            scrollTrigger:{trigger:el,start:'top 87%'}});
        });
      }else{
        var io=new IntersectionObserver(function(es: any){
          es.forEach(function(en: any){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});
        },{threshold:.12});
        root.querySelectorAll('[data-reveal]').forEach(function(el: any){io.observe(el);});
        (root.querySelector('#timeline-fill') as any).style.height='100%';
      }

      /* cards de áreas: tilt 3D + brilho + clique para a triagem */
      var selInteresse=(root.querySelector('#interesse') as any);
      root.querySelectorAll('.area').forEach(function(card: any){
        if(matchMedia('(pointer:fine)').matches){
          card.addEventListener('pointermove',function(e: any){
            var r=card.getBoundingClientRect();
            var x=(e.clientX-r.left)/r.width, y=(e.clientY-r.top)/r.height;
            card.style.setProperty('--mx',(x*100)+'%');
            card.style.setProperty('--my',(y*100)+'%');
            card.style.transform='perspective(950px) rotateX('+((.5-y)*6)+'deg) rotateY('+((x-.5)*8)+'deg) translateY(-5px)';
          });
          card.addEventListener('pointerleave',function(){card.style.transform='';});
        }
        card.addEventListener('click',function(){
          if(selInteresse && (card as any).dataset.interesse) selInteresse.value=(card as any).dataset.interesse;
          (root.querySelector('#triagem') as any).scrollIntoView({behavior:'smooth'});
        });
      });

      /* botões magnéticos */
      if(matchMedia('(pointer:fine)').matches){
        root.querySelectorAll('.btn').forEach(function(btn: any){
          btn.addEventListener('pointermove',function(e: any){
            var r=btn.getBoundingClientRect();
            btn.style.transform='translate('+((e.clientX-r.left-r.width/2)*.12)+'px,'+((e.clientY-r.top-r.height/2)*.2)+'px)';
          });
          btn.addEventListener('pointerleave',function(){btn.style.transform='';});
        });
      }

      /* triagem em 3 perguntas */
      var perguntas=[
        {q:'O que aconteceu com o seu benefício?',
         opts:['O INSS negou meu pedido','Recebo menos do que deveria','Ainda não fiz o pedido','Foi cortado / suspenso']},
        {q:'Você já tem documentos do seu tempo de trabalho?',
         opts:['Tenho carteira e carnês','Tenho parte dos documentos','Quase nada guardado','Não sei o que tenho']},
        {q:'Como prefere ser atendido?',
         opts:['Online, pelo WhatsApp','Presencial, com hora marcada','Tanto faz, quero resolver','Um familiar me ajuda nisso']}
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
              if(hasGsap) gsap.fromTo(bodyEl,{opacity:0,x:38},{opacity:1,x:0,duration:.5,ease:'power2.out'});
              renderQuiz();
            }else{
              stepEl.textContent='Triagem concluída';
              barEl.style.width='100%';
              bodyEl.style.display='none';
              resEl.style.display='block';
              (root.querySelector('#quiz-resumo') as any).textContent=
                'Você contou: "'+respostas[0]+'". Esse é exatamente o tipo de caso que analisamos todos os dias. '+
                'Na conversa inicial, estudamos seus documentos e mostramos os caminhos possíveis, sem compromisso.';
              if(hasGsap){
                gsap.fromTo(resEl,{opacity:0,y:32},{opacity:1,y:0,duration:.7,ease:'power3.out'});
                gsap.fromTo('#quiz-stamp',{scale:2.6,opacity:0,rotate:16},
                  {scale:1,opacity:1,rotate:-4,duration:.5,ease:'power4.in',delay:.3});
              }
            }
          });
          optsEl.appendChild(b);
        });
      }
      renderQuiz();

      /* estimador de revisão */
      function fmt(v: any){return v.toLocaleString('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0});}
      var inBen=(root.querySelector('#in-beneficio') as any),
          inDif=(root.querySelector('#in-diferenca') as any),
          inMes=(root.querySelector('#in-meses') as any);
      function fillRange(input: any){
        input.style.setProperty('--fill',((input.value-input.min)/(input.max-input.min)*100)+'%');
      }
      function estimar(){
        [inBen,inDif,inMes].forEach(fillRange);
        var ben=+inBen.value, dif=+inDif.value, meses=+inMes.value;
        var mensal=ben*dif/100, retro=mensal*meses;
        (root.querySelector('#out-beneficio') as any).textContent=fmt(ben);
        (root.querySelector('#out-diferenca') as any).textContent=dif+'%';
        (root.querySelector('#out-meses') as any).textContent=meses+' meses';
        (root.querySelector('#out-mensal') as any).textContent=fmt(mensal)+'/mês';
        (root.querySelector('#out-retro') as any).textContent=
          'Em '+meses+' meses, seriam cerca de '+fmt(retro)+' em valores atrasados.';
        var base=118;
        (root.querySelector('#bar-atual') as any).style.height=base+'px';
        (root.querySelector('#bar-revisado') as any).style.height=Math.min(148,base*(1+dif/100))+'px';
      }
      [inBen,inDif,inMes].forEach(function(i: any){i.addEventListener('input',estimar);});
      estimar();

      /* formulário */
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
