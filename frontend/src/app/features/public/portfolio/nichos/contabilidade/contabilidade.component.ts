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
  selector: 'app-contabilidade',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contabilidade.component.html',
  styleUrls: ['./contabilidade.component.scss'],
})
export class ContabilidadeComponent implements AfterViewInit, OnDestroy {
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

      var itens=['Abertura de empresa','Simples Nacional','Folha de pagamento','BPO financeiro','Migração de contador','MEI que cresceu'];
      var seq=itens.map(function(i: any){return '<span>'+i+' <b>▲</b></span>';}).join('');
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
        gsap.from('.hero p.lead,.hero-ctas,.dash-card',{y:36,opacity:0,duration:1,stagger:.15,ease:'power3.out',delay:.65});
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

      /* simulador de regime */
      var tipo='Serviços';
      function fmt(v: any){return v.toLocaleString('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0});}
      var inFat=(root.querySelector('#in-fat') as any);
      function simular(){
        inFat.style.setProperty('--fill',((inFat.value-inFat.min)/(inFat.max-inFat.min)*100)+'%');
        var fat=+inFat.value, anual=fat*12;
        (root.querySelector('#out-fat') as any).textContent=fmt(fat)+'/mês';
        var aliquota = tipo==='Serviços' ? (anual<=180000?0.06:anual<=360000?0.112:0.135)
                                         : (anual<=180000?0.04:anual<=360000?0.073:0.095);
        var simples=fat*aliquota;
        var meiOk = anual<=81000;
        var mei = 75;
        var maximo=Math.max(simples,mei,1);
        (root.querySelector('#bar-simples') as any).style.width=(simples/maximo*100)+'%';
        (root.querySelector('#bar-mei') as any).style.width=(meiOk?(mei/maximo*100):0)+'%';
        (root.querySelector('#val-simples') as any).textContent=fmt(simples)+'/mês';
        (root.querySelector('#val-mei') as any).textContent=meiOk?('~'+fmt(mei)+'/mês'):'não elegível';
        var verdict=(root.querySelector('#out-verdict') as any), desc=(root.querySelector('#out-desc') as any);
        if(meiOk){
          verdict.innerHTML='Hoje o <span class="grad">MEI</span> ainda cabe';
          desc.textContent='Com '+fmt(anual)+' por ano, você está dentro do limite do MEI. '+
            'Mas se o faturamento seguir subindo, vale planejar a migração antes de estourar.';
        }else{
          verdict.innerHTML='Você já passou do <span class="grad">MEI</span>';
          desc.textContent='Com '+fmt(anual)+' por ano, o caminho é ME no Simples Nacional, '+
            'com imposto estimado de '+fmt(simples)+' por mês para '+tipo.toLowerCase()+'.';
        }
      }
      inFat.addEventListener('input',simular);
      root.querySelectorAll('[data-pick="tipo"] .chip').forEach(function(chip: any){
        chip.addEventListener('click',function(){
          root.querySelectorAll('[data-pick="tipo"] .chip').forEach(function(c: any){c.classList.remove('active');});
          chip.classList.add('active');
          tipo=chip.textContent.trim();
          simular();
        });
      });
      simular();

      /* checklist de abertura */
      var items=root.querySelectorAll('.check-item');
      function syncCheck(){
        var done=root.querySelectorAll('.check-item.done').length;
        var pct=Math.round(done/items.length*100);
        (root.querySelector('#check-fill') as any).style.width=pct+'%';
        (root.querySelector('#check-cap') as any).textContent =
          pct===100 ? '100% — pronto para abrir com a Prisma' : pct+'% pronto para abrir';
      }
      items.forEach(function(item: any){
        item.addEventListener('click',function(){
          item.classList.toggle('done');
          syncCheck();
          if(hasGsap) gsap.fromTo(item,{scale:.985},{scale:1,duration:.35,ease:'power2.out'});
        });
      });
      syncCheck();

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
