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
  selector: 'app-pet-veterinaria',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pet-veterinaria.component.html',
  styleUrls: ['./pet-veterinaria.component.scss'],
})
export class PetVeterinariaComponent implements AfterViewInit, OnDestroy {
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

      var paw='<svg viewBox="0 0 24 24"><path d="M12 13.2c2.9 0 5.6 2.1 5.6 4.4 0 1.6-1.2 2.7-3 2.7-1 0-1.7-.4-2.6-.4s-1.6.4-2.6.4c-1.8 0-3-1.1-3-2.7 0-2.3 2.7-4.4 5.6-4.4zM6.1 8.4c1-.3 2.2.7 2.6 2.1.4 1.4-.1 2.7-1.1 3-1 .3-2.2-.7-2.6-2.1-.4-1.4.1-2.7 1.1-3zm11.8 0c1 .3 1.5 1.6 1.1 3-.4 1.4-1.6 2.4-2.6 2.1-1-.3-1.5-1.6-1.1-3 .4-1.4 1.6-2.4 2.6-2.1zM9.4 3.6c1.1-.2 2.2 1 2.4 2.5.2 1.5-.5 2.8-1.6 3-1.1.2-2.2-1-2.4-2.5-.2-1.5.5-2.8 1.6-3zm5.2 0c1.1.2 1.8 1.5 1.6 3-.2 1.5-1.3 2.7-2.4 2.5-1.1-.2-1.8-1.5-1.6-3 .2-1.5 1.3-2.7 2.4-2.5z"/></svg>';
      var itens=['Banho premium','Tosa na tesoura','Consulta veterinária','Vacinas em dia','Táxi pet','Planos de assinatura'];
      var seq=itens.map(function(i: any){return '<span>'+i+' '+paw+'</span>';}).join('');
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
        gsap.from('.hero p.lead,.hero-ctas,.appt-card',{y:36,opacity:0,duration:1,stagger:.15,ease:'power3.out',delay:.65});
        gsap.from('.hero-bar div',{y:28,opacity:0,duration:.9,stagger:.1,ease:'power3.out',delay:.95});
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
            var p=Math.min((t-t0)/1500,1), e=1-Math.pow(1-p,3);
            el.textContent=Math.round(target*e)+suffix;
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
            btn.style.transform='translate('+((e.clientX-r.left-r.width/2)*.13)+'px,'+((e.clientY-r.top-r.height/2)*.2)+'px)';
          });
          btn.addEventListener('pointerleave',function(){btn.style.transform='';});
        });
      }

      /* agendamento */
      var state: any = {service:'Banho',size:'Pequeno',day:'Hoje',time:'10:30'};
      var precos={'Banho':{Pequeno:60,'Médio':80,Grande:110,Gato:70},
                  'Tosa':{Pequeno:90,'Médio':115,Grande:150,Gato:100},
                  'Banho + Tosa':{Pequeno:130,'Médio':170,Grande:230,Gato:150},
                  'Consulta':{Pequeno:150,'Médio':150,Grande:150,Gato:150}};
      var duracoes={'Banho':'~1h','Tosa':'~1h30','Banho + Tosa':'~2h','Consulta':'~40min'};
      function syncSummary(){
        (root.querySelector('#sum-service') as any).textContent=state.service;
        (root.querySelector('#sum-size') as any).textContent=state.size;
        (root.querySelector('#sum-when') as any).textContent=state.day+' · '+state.time;
        (root.querySelector('#sum-duration') as any).textContent=duracoes[state.service];
        (root.querySelector('#sum-price') as any).textContent='a partir de R$ '+precos[state.service][state.size];
        var sel=(root.querySelector('#interesse') as any);
        if(sel) sel.value=state.service;
        if(hasGsap) gsap.fromTo('.summary',{scale:.985},{scale:1,duration:.4,ease:'power2.out'});
      }
      root.querySelectorAll('[data-pick]').forEach(function(group: any){
        var key=(group as any).dataset.pick;
        group.querySelectorAll('.chip').forEach(function(chip: any){
          chip.addEventListener('click',function(){
            group.querySelectorAll('.chip').forEach(function(c: any){c.classList.remove('active');});
            chip.classList.add('active');
            state[key]=chip.textContent.trim();
            syncSummary();
          });
        });
      });
      root.querySelectorAll('.card[data-service]').forEach(function(card: any){
        card.addEventListener('click',function(){
          root.querySelectorAll('.card[data-service]').forEach(function(c: any){c.classList.remove('selected');});
          card.classList.add('selected');
          state.service=(card as any).dataset.service;
          root.querySelectorAll('[data-pick="service"] .chip').forEach(function(c: any){
            c.classList.toggle('active',c.textContent.trim()===state.service);
          });
          syncSummary();
          (root.querySelector('#agendar') as any).scrollIntoView({behavior:'smooth'});
        });
      });
      syncSummary();

      /* planos com toggle */
      root.querySelectorAll('.toggle button').forEach(function(btn: any){
        btn.addEventListener('click',function(){
          root.querySelectorAll('.toggle button').forEach(function(b: any){b.classList.remove('active');});
          btn.classList.add('active');
          var periodo=(btn as any).dataset.period;
          root.querySelectorAll('[data-price]').forEach(function(el: any){
            el.textContent=el.dataset[periodo];
            var save=el.closest('.plan').querySelector('[data-save]');
            if(save){
              save.textContent = periodo==='trimestral'
                ? 'Você economiza R$ '+((+(el as any).dataset.mensal - +(el as any).dataset.trimestral)*3)+' no trimestre'
                : '';
            }
          });
          if(hasGsap) gsap.fromTo('.plan .value',{y:10,opacity:.3},{y:0,opacity:1,duration:.5,stagger:.08,ease:'power2.out'});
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
