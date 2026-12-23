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
  selector: 'app-clinica-odonto-estetica',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './clinica-odonto-estetica.component.html',
  styleUrls: ['./clinica-odonto-estetica.component.scss'],
})
export class ClinicaOdontoEsteticaComponent implements AfterViewInit, OnDestroy {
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
      var itens=['Implantes guiados','Lentes de porcelana','Harmonização facial',
                 'Ortodontia invisível','Planejamento 3D','Clareamento'];
      var seq=itens.map(function(i: any){return '<span>'+i+' <b>✦</b></span>';}).join('');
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

      if(hasGsap){
        gsap.registerPlugin(ScrollTrigger);
        gsap.to('.line-mask>span',{y:0,duration:1.2,stagger:.15,ease:'power4.out',delay:.15});
        gsap.from('.hero .lead,.hero-ctas',{y:38,opacity:0,duration:1,stagger:.15,ease:'power3.out',delay:.75});
        gsap.from('.hero-bar div',{y:32,opacity:0,duration:.9,stagger:.1,ease:'power3.out',delay:1});
        gsap.from('.badge-rot',{scale:.6,opacity:0,duration:1.1,ease:'back.out(1.6)',delay:1.05});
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
          es.forEach(function(en: any){
            if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}
          });
        },{threshold:.12});
        root.querySelectorAll('[data-reveal]').forEach(function(el: any){io.observe(el);});
      }

      /* contadores da faixa de stats */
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

      /* tilt 3D + brilho nos cards, botões magnéticos */
      if(matchMedia('(pointer:fine)').matches){
        root.querySelectorAll('.tcard').forEach(function(card: any){
          card.addEventListener('pointermove',function(e: any){
            var r=card.getBoundingClientRect();
            var x=(e.clientX-r.left)/r.width, y=(e.clientY-r.top)/r.height;
            card.style.setProperty('--mx',(x*100)+'%');
            card.style.setProperty('--my',(y*100)+'%');
            card.style.transform='perspective(950px) rotateX('+((.5-y)*6)+'deg) rotateY('+((x-.5)*8)+'deg) translateY(-5px)';
          });
          card.addEventListener('pointerleave',function(){card.style.transform='';});
        });
        root.querySelectorAll('.btn').forEach(function(btn: any){
          btn.addEventListener('pointermove',function(e: any){
            var r=btn.getBoundingClientRect();
            btn.style.transform='translate('+((e.clientX-r.left-r.width/2)*.13)+'px,'+
              ((e.clientY-r.top-r.height/2)*.22)+'px)';
          });
          btn.addEventListener('pointerleave',function(){btn.style.transform='';});
        });
      }

      /* antes / depois arrastável */
      root.querySelectorAll('.ba').forEach(function(ba: any){
        var dragging=false;
        function setPos(clientX: any){
          var r=ba.getBoundingClientRect();
          var p=Math.max(4,Math.min(96,((clientX-r.left)/r.width)*100));
          ba.style.setProperty('--pos',p+'%');
        }
        ba.addEventListener('pointerdown',function(e: any){
          dragging=true; ba.setPointerCapture(e.pointerId); setPos(e.clientX);
        });
        ba.addEventListener('pointermove',function(e: any){if(dragging) setPos(e.clientX);});
        ba.addEventListener('pointerup',function(){dragging=false;});
      });

      /* tons do sorriso */
      var smile=(root.querySelector('#smile-img') as any);
      root.querySelectorAll('.shade').forEach(function(btn: any){
        btn.addEventListener('click',function(){
          root.querySelectorAll('.shade').forEach(function(b: any){b.classList.remove('active');});
          btn.classList.add('active');
          if(smile) smile.style.filter=(btn as any).dataset.filter;
        });
      });

      /* agendamento interativo */
      var state: any = {treatment:'Implantes',day:'Amanhã',time:'10:30'};
      function syncSummary(animate: any){
        (root.querySelector('#sum-treatment') as any).textContent=state.treatment;
        (root.querySelector('#sum-day') as any).textContent=state.day;
        (root.querySelector('#sum-time') as any).textContent=state.time;
        var sel=(root.querySelector('#interesse') as any);
        if(sel) sel.value=state.treatment;
        if(animate && hasGsap){
          gsap.fromTo('.summary',{scale:.985},{scale:1,duration:.45,ease:'power2.out'});
        }
      }
      root.querySelectorAll('[data-pick]').forEach(function(group: any){
        var key=(group as any).dataset.pick;
        group.querySelectorAll('.chip').forEach(function(chip: any){
          chip.addEventListener('click',function(){
            group.querySelectorAll('.chip').forEach(function(c: any){c.classList.remove('active');});
            chip.classList.add('active');
            state[key]=chip.textContent.trim();
            syncSummary(true);
          });
        });
      });
      root.querySelectorAll('.tcard').forEach(function(card: any){
        card.addEventListener('click',function(){
          root.querySelectorAll('.tcard').forEach(function(c: any){c.classList.remove('selected');});
          card.classList.add('selected');
          state.treatment=(card as any).dataset.treatment;
          root.querySelectorAll('[data-pick="treatment"] .chip').forEach(function(c: any){
            c.classList.toggle('active',c.textContent.trim()===state.treatment);
          });
          syncSummary(false);
          (root.querySelector('#agendar') as any).scrollIntoView({behavior:'smooth'});
        });
      });
      syncSummary(false);

      /* formulário demonstrativo */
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
