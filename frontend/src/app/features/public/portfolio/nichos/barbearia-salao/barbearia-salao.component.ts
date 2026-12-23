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
  selector: 'app-barbearia-salao',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './barbearia-salao.component.html',
  styleUrls: ['./barbearia-salao.component.scss'],
})
export class BarbeariaSalaoComponent implements AfterViewInit, OnDestroy {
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
      var itens=['Corte clássico','Barba ritual','Degradê','Toalha quente','Dia do noivo','Agendamento online'];
      var seq=itens.map(function(i: any){return '<span>'+i+' ✂</span>';}).join('');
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
        gsap.from('.hero p.lead,.hero-ctas',{y:36,opacity:0,duration:1,stagger:.15,ease:'power3.out',delay:.7});
        gsap.from('.hero-bar div',{y:30,opacity:0,duration:.9,stagger:.1,ease:'power3.out',delay:.95});
        gsap.from('.pole',{y:-60,opacity:0,duration:1.2,ease:'power3.out',delay:.5});
        gsap.to('.hero-media',{yPercent:15,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
        root.querySelectorAll('[data-reveal]').forEach(function(el: any){
          gsap.to(el,{opacity:1,y:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 87%'}});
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
            el.textContent=Math.round(target*e).toLocaleString('pt-BR')+suffix;
            if(p<1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
        }
        new IntersectionObserver(function(es,o){if(es[0].isIntersecting){run();o.disconnect();}},{threshold:.4}).observe(el);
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
      /* agendamento com total ao vivo */
      var servicos=[];
      root.querySelectorAll('.menu-item').forEach(function(item: any){
        servicos.push({nome:(item as any).dataset.service, preco:parseInt((item as any).dataset.price,10)});
      });
      var state: any = {service:servicos[0].nome, price:servicos[0].preco, barber:'Sem preferência', day:'Hoje', time:'11:30'};
      var extrasAtivos={};
      var chipsServico=(root.querySelector('[data-pick="service"]') as any);
      var select=(root.querySelector('#interesse') as any);
      servicos.forEach(function(s,i){
        var b=document.createElement('button');
        b.type='button'; b.className='chip'+(i===0?' active':'');
        b.textContent=s.nome+' · R$ '+s.preco;
        (b as any).dataset.nome=s.nome; (b as any).dataset.preco=s.preco;
        b.addEventListener('click',function(){ selecionarServico(s.nome,s.preco); });
        chipsServico.appendChild(b);
        var opt=document.createElement('option');
        opt.textContent=s.nome; opt.value=s.nome;
        select.appendChild(opt);
      });
      function fmt(v: any){return 'R$ '+v.toLocaleString('pt-BR');}
      function syncSummary(){
        var extras=Object.keys(extrasAtivos);
        var total=state.price+extras.reduce(function(s,k){return s+extrasAtivos[k];},0);
        (root.querySelector('#sum-service') as any).textContent=state.service;
        (root.querySelector('#sum-extras') as any).textContent=extras.length?extras.join(', '):'Nenhum';
        (root.querySelector('#sum-barber') as any).textContent=state.barber;
        (root.querySelector('#sum-when') as any).textContent=state.day+' · '+state.time;
        var totalEl=(root.querySelector('#sum-total') as any);
        var from=parseInt(totalEl.textContent.replace(/\D/g,''),10)||0;
        var t0=performance.now();
        function tick(t: any){
          var p=Math.min((t-t0)/500,1), e=1-Math.pow(1-p,3);
          totalEl.textContent=fmt(Math.round(from+(total-from)*e));
          if(p<1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        if(select) select.value=state.service;
        if(hasGsap) gsap.fromTo('.summary',{scale:.985},{scale:1,duration:.45,ease:'power2.out'});
      }
      function selecionarServico(nome: any, preco: any){
        state.service=nome; state.price=preco;
        chipsServico.querySelectorAll('.chip').forEach(function(c: any){
          c.classList.toggle('active',(c as any).dataset.nome===nome);
        });
        root.querySelectorAll('.menu-item').forEach(function(item: any){
          item.classList.toggle('selected',(item as any).dataset.service===nome);
        });
        syncSummary();
      }
      root.querySelectorAll('.menu-item').forEach(function(item: any){
        item.addEventListener('click',function(){
          selecionarServico((item as any).dataset.service,parseInt((item as any).dataset.price,10));
          (root.querySelector('#agendar') as any).scrollIntoView({behavior:'smooth'});
        });
      });
      root.querySelectorAll('.extra').forEach(function(extra: any){
        extra.addEventListener('click',function(){
          var nome=(extra as any).dataset.extra, preco=parseInt((extra as any).dataset.price,10);
          if(extrasAtivos[nome]){ delete extrasAtivos[nome]; extra.classList.remove('active'); extra.querySelector('.box').textContent=''; }
          else{ extrasAtivos[nome]=preco; extra.classList.add('active'); extra.querySelector('.box').textContent='✓'; }
          syncSummary();
        });
      });
      root.querySelectorAll('[data-pick]').forEach(function(group: any){
        var key=(group as any).dataset.pick;
        if(key==='service') return;
        group.querySelectorAll('.chip').forEach(function(chip: any){
          chip.addEventListener('click',function(){
            group.querySelectorAll('.chip').forEach(function(c: any){c.classList.remove('active');});
            chip.classList.add('active');
            state[key]=chip.textContent.trim();
            syncSummary();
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
