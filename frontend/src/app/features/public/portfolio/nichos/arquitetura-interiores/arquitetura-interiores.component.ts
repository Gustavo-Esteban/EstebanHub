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
  selector: 'app-arquitetura-interiores',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './arquitetura-interiores.component.html',
  styleUrls: ['./arquitetura-interiores.component.scss'],
})
export class ArquiteturaInterioresComponent implements AfterViewInit, OnDestroy {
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

      var itens=['Residencial','Comercial','Interiores','Projeto em 3D','Obra acompanhada','Marcenaria autoral'];
      var seq=itens.map(function(i: any){return '<span>'+i+' <b>◆</b></span>';}).join('');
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
        gsap.to('.line-mask>span',{y:0,duration:1.2,stagger:.16,ease:'power4.out',delay:.15});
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
        root.querySelectorAll('.project').forEach(function(card: any){
          card.addEventListener('pointermove',function(e: any){
            var r=card.getBoundingClientRect();
            var x=(e.clientX-r.left)/r.width, y=(e.clientY-r.top)/r.height;
            card.style.setProperty('--mx',(x*100)+'%');
            card.style.setProperty('--my',(y*100)+'%');
            card.style.transform='perspective(950px) rotateX('+((.5-y)*5)+'deg) rotateY('+((x-.5)*7)+'deg)';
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

      root.querySelectorAll('.filter').forEach(function(btn: any){
        btn.addEventListener('click',function(){
          root.querySelectorAll('.filter').forEach(function(b: any){b.classList.remove('active');});
          btn.classList.add('active');
          var f=(btn as any).dataset.filter;
          root.querySelectorAll('.project').forEach(function(card: any){
            var show=f==='todos'||(card as any).dataset.cat===f;
            card.classList.toggle('hide',!show);
            if(show && hasGsap) gsap.fromTo(card,{opacity:0,y:26,scale:.97},{opacity:1,y:0,scale:1,duration:.55,ease:'power2.out'});
          });
        });
      });

      function fmt(v: any){
        if(v>=1000000) return 'R$ '+(v/1000000).toFixed(2).replace('.',',')+' mi';
        return v.toLocaleString('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0});
      }
      var inArea=(root.querySelector('#in-area') as any), rate=6800, padrao='Assinatura';
      function estimar(){
        inArea.style.setProperty('--fill',((inArea.value-inArea.min)/(inArea.max-inArea.min)*100)+'%');
        var area=+inArea.value, base=area*rate;
        (root.querySelector('#out-area') as any).textContent=area+' m²';
        (root.querySelector('#out-faixa') as any).textContent=fmt(base*.9)+' – '+fmt(base*1.1).replace('R$ ','');
        (root.querySelector('#out-resumo') as any).textContent=area+' m² no padrão '+padrao+', projeto e obra.';
      }
      inArea.addEventListener('input',estimar);
      root.querySelectorAll('#padrao-chips .chip').forEach(function(chip: any){
        chip.addEventListener('click',function(){
          root.querySelectorAll('#padrao-chips .chip').forEach(function(c: any){c.classList.remove('active');});
          chip.classList.add('active');
          rate=+(chip as any).dataset.rate; padrao=chip.textContent.trim();
          estimar();
        });
      });
      estimar();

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
