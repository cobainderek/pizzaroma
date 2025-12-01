import { useEffect } from 'react';

/**
 * Componente VLibras - Widget de tradução para Libras
 * 
 * A inicialização principal é feita no index.html para garantir
 * carregamento precoce e pré-renderização. Este componente serve 
 * como backup, verificação adicional e otimização de elementos.
 */
const VLibras = () => {
  useEffect(() => {
    // Cache de elementos já processados para evitar reprocessamento
    const processedElementsCache = new WeakSet();
    
    // Função para pré-processar elementos React para tradução rápida
    const preProcessReactElements = () => {
      // Processa imediatamente sem delay para máxima velocidade
      requestAnimationFrame(() => {
        // Seletores específicos do projeto PizzaRoma para tradução ultra-rápida
        const elementsToPreProcess = [
          // Elementos gerais
          'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
          'p', 'span', 'a', 'button', 'label',
          '[role="button"]', '[aria-label]',
          // Header
          '.header h1', '.nav-link', '.logo h1',
          // Footer
          '.footer h6', '.footer a', '.footer p',
          '.footer-col h6', '.accessibility-note',
          // Cardápio
          '.cardapio-header h1', '.cardapio-header p',
          '.produto-card h3', '.produto-card h4',
          '.produto-descricao', '.produto-preco',
          '.produto-botao', '.produto-tag',
          '.section-header h2', '.bebidas-subtitulo',
          '.carrinho-nome', '.carrinho-preco-unit',
          '.carrinho-extra', '.filtro-chip',
          // Home
          '.splash-title', '.splash-subtitle',
          '.splash-label', '.splash-button',
          '.hero-title', '.hero-subtitle',
          '.destaque-card h3', '.destaque-card p',
          '.destaque-preco', '.destaque-botao',
          // Sobre
          '.sobre-title', '.sobre-text p',
          '.sobre-content p', '.sobre-history h2',
          // Contato
          '.contato-title', '.contato-form label',
          '.contato-form input[placeholder]',
          '.contato-form textarea[placeholder]',
          '.contato-botao',
          // Checkout
          '.checkout-title', '.checkout-resumo h3',
          '.checkout-item', '.checkout-total',
          // Modal Pizza
          '.pizza-modal h2', '.pizza-modal h3',
          '.pizza-modal-nome', '.pizza-modal-descricao',
          '.pizza-tipo-chip', '.pizza-complemento-chip',
          '.btn-confirmar', '.btn-cancelar',
          // Carrinho
          '.carrinho-lista li', '.carrinho-vazio',
          '.cupom-input-linha input[placeholder]',
          '.linha-resumo span', '.btn-finalizar',
          '.btn-limpar'
        ];
        
        let processedCount = 0;
        
        elementsToPreProcess.forEach((selector) => {
          try {
            const elements = document.querySelectorAll(selector);
            elements.forEach((el) => {
              // Verifica se já foi processado usando cache
              if (processedElementsCache.has(el)) {
                return;
              }
              
              // Marca elementos para pré-processamento se tiverem texto
              const text = el.textContent?.trim() || el.getAttribute('placeholder') || el.getAttribute('aria-label');
              if (text && !el.hasAttribute('data-vlibras-preprocessed')) {
                el.setAttribute('data-vlibras-preprocessed', 'true');
                // Adiciona atributos adicionais para acelerar tradução
                if (el.textContent) {
                  el.setAttribute('data-vlibras-text', el.textContent.trim());
                }
                processedElementsCache.add(el);
                processedCount++;
              }
            });
          } catch (e) {
            // Ignora erros de seletores
          }
        });
        
        // Força atualização do VLibras se estiver inicializado
        if (window.vlibrasWidgetInstance && processedCount > 0) {
          try {
            // Notifica o VLibras sobre novos elementos
            if (window.vlibrasWidgetInstance.update) {
              window.vlibrasWidgetInstance.update();
            }
          } catch (e) {
            // Ignora erros silenciosamente
          }
        }
        
        if (processedCount > 0) {
          console.log(`[VLibras] ${processedCount} elementos pré-processados para tradução rápida`);
        }
        
        // Notifica que elementos React foram pré-processados
        if (typeof window.CustomEvent !== 'undefined') {
          window.dispatchEvent(new CustomEvent('vlibras:react-elements-preprocessed', {
            detail: { count: processedCount }
          }));
        }
      });
    };
    // Função para garantir que o painel não seja cortado - SOLUÇÃO AGRESSIVA
    const ensureNotClipped = () => {
      // Busca todos os elementos do VLibras
      const vwElement = document.querySelector('div[vw]');
      const vwPluginWrapper = document.querySelector('div[vw-plugin-wrapper]');
      const vwButton = document.querySelector('div[vw-access-button]');
      const allVwElements = document.querySelectorAll('[vw], [vw-access-button], [vw-plugin-wrapper], .vw-plugin-top-wrapper');
      
      // Posiciona o elemento principal no canto inferior direito
      if (vwElement) {
        vwElement.style.setProperty('position', 'fixed', 'important');
        vwElement.style.setProperty('bottom', '0', 'important');
        vwElement.style.setProperty('right', '0', 'important');
        vwElement.style.setProperty('z-index', '99999', 'important');
        vwElement.style.setProperty('overflow', 'visible', 'important');
        vwElement.style.setProperty('left', 'auto', 'important');
        vwElement.style.setProperty('top', 'auto', 'important');
        vwElement.style.setProperty('visibility', 'visible', 'important');
        vwElement.style.setProperty('opacity', '1', 'important');
        vwElement.style.setProperty('display', 'block', 'important');
        
        // Garante que todos os filhos sejam visíveis
        const allChildren = vwElement.querySelectorAll('*');
        allChildren.forEach(child => {
          child.style.setProperty('visibility', 'visible', 'important');
          child.style.setProperty('opacity', '1', 'important');
        });
      }
      
      // Posiciona o botão de acesso no canto inferior direito
      if (vwButton) {
        vwButton.style.setProperty('position', 'fixed', 'important');
        vwButton.style.setProperty('bottom', '0', 'important');
        vwButton.style.setProperty('right', '0', 'important');
        vwButton.style.setProperty('z-index', '99999', 'important');
        vwButton.style.setProperty('left', 'auto', 'important');
        vwButton.style.setProperty('top', 'auto', 'important');
        vwButton.style.setProperty('visibility', 'visible', 'important');
        vwButton.style.setProperty('opacity', '1', 'important');
        vwButton.style.setProperty('display', 'block', 'important');
        vwButton.style.setProperty('cursor', 'pointer', 'important');
        
        // Garante que todos os filhos sejam visíveis
        const buttonChildren = vwButton.querySelectorAll('*');
        buttonChildren.forEach(child => {
          child.style.setProperty('visibility', 'visible', 'important');
          child.style.setProperty('opacity', '1', 'important');
        });
      }
      
      // Posiciona o painel wrapper relativo ao div[vw], não fixo na tela
      if (vwPluginWrapper) {
        vwPluginWrapper.style.setProperty('position', 'absolute', 'important');
        vwPluginWrapper.style.setProperty('bottom', '0', 'important');
        vwPluginWrapper.style.setProperty('right', '0', 'important');
        vwPluginWrapper.style.setProperty('z-index', '99999', 'important');
        vwPluginWrapper.style.setProperty('overflow', 'visible', 'important');
        vwPluginWrapper.style.setProperty('max-width', 'calc(100vw - 20px)', 'important');
        vwPluginWrapper.style.setProperty('max-height', 'calc(100vh - 20px)', 'important');
        vwPluginWrapper.style.setProperty('left', 'auto', 'important');
        vwPluginWrapper.style.setProperty('top', 'auto', 'important');
        vwPluginWrapper.style.setProperty('visibility', 'visible', 'important');
        vwPluginWrapper.style.setProperty('opacity', '1', 'important');
        vwPluginWrapper.style.setProperty('display', 'block', 'important');
        
        // Garante que os filhos não saiam dos limites e sejam visíveis
        const children = vwPluginWrapper.querySelectorAll('*');
        children.forEach(child => {
          child.style.setProperty('overflow', 'visible', 'important');
          child.style.setProperty('max-width', '100%', 'important');
          child.style.setProperty('max-height', '100%', 'important');
          child.style.setProperty('visibility', 'visible', 'important');
          child.style.setProperty('opacity', '1', 'important');
          // Remove position fixed dos filhos para não saírem do container
          if (child.style.position === 'fixed') {
            child.style.setProperty('position', 'relative', 'important');
          }
        });
      }

      // Garante que body e html não cortem
      document.body.style.setProperty('overflow-x', 'visible', 'important');
      document.documentElement.style.setProperty('overflow-x', 'visible', 'important');
      
      // Remove overflow hidden de containers principais quando VLibras está aberto
      const isOpen = vwElement && (vwElement.classList.contains('enabled') || vwPluginWrapper?.offsetHeight > 50);
      if (isOpen) {
        document.body.style.setProperty('overflow', 'visible', 'important');
        document.documentElement.style.setProperty('overflow', 'visible', 'important');
        const app = document.querySelector('.App');
        if (app) {
          app.style.setProperty('overflow', 'visible', 'important');
        }
        const root = document.querySelector('#root');
        if (root) {
          root.style.setProperty('overflow', 'visible', 'important');
        }
      }
    };

    // Verifica se já foi inicializado ou está carregando (evita duplicação)
    if (window.vlibrasInitialized || window.vlibrasWidgetInstance || window.vlibrasLoading) {
      // Ainda assim, garante que não esteja cortado
      setTimeout(ensureNotClipped, 500);
      return;
    }

    // Função de inicialização com tratamento de erros
    const tryInitVLibras = () => {
      try {
        if (window.VLibras && typeof window.VLibras.Widget === 'function') {
          if (!window.vlibrasWidgetInstance) {
            window.vlibrasWidgetInstance = new window.VLibras.Widget('https://vlibras.gov.br/app');
            window.vlibrasInitialized = true;
            window.vlibrasLoading = false;
            console.log('[VLibras React] Widget inicializado como backup');
            
            // Notifica inicialização bem-sucedida
            if (typeof window.CustomEvent !== 'undefined') {
              window.dispatchEvent(new CustomEvent('vlibras:initialized'));
            }
            
            // Garante que não esteja cortado após inicialização
            setTimeout(ensureNotClipped, 500);
            return true;
          }
        }
      } catch (error) {
        console.error('[VLibras React] Erro ao inicializar:', error);
      }
      return false;
    };

    // Escuta eventos de inicialização e pré-renderização
    const handleInitialized = () => {
      console.log('[VLibras React] Widget inicializado pelo script HTML (pré-renderizado)');
      setTimeout(ensureNotClipped, 500);
      // Pré-processa elementos React após inicialização
      preProcessReactElements();
    };
    
    const handlePreRenderReady = () => {
      console.log('[VLibras React] Pré-renderização pronta');
      preProcessReactElements();
    };
    
    if (typeof window.addEventListener !== 'undefined') {
      window.addEventListener('vlibras:initialized', handleInitialized);
      window.addEventListener('vlibras:prerender-ready', handlePreRenderReady);
      
      // Se já estiver inicializado, processa imediatamente
      if (window.vlibrasInitialized || window.vlibrasPreRenderReady) {
        preProcessReactElements();
      }
    }

    // Verificação periódica para garantir que não esteja cortado (mais frequente)
    const checkInterval = setInterval(() => {
      ensureNotClipped();
    }, 300); // Verifica a cada 300ms

    // Observer para detectar quando o painel abre/fecha
    let observer = null;
    const vwElement = document.querySelector('div[vw]');
    
    if (vwElement && typeof MutationObserver !== 'undefined') {
      observer = new MutationObserver(() => {
        ensureNotClipped();
      });
      
      observer.observe(vwElement, {
        attributes: true,
        attributeFilter: ['class', 'style'],
        childList: true,
        subtree: true,
        characterData: false
      });
    }

    // Aguarda um pouco para não interferir com a inicialização do HTML
    const timer = setTimeout(() => {
      // Só tenta se ainda não foi inicializado e não está carregando
      if (!window.vlibrasInitialized && !window.vlibrasWidgetInstance && !window.vlibrasLoading) {
        if (window.VLibras) {
          tryInitVLibras();
        } else {
          // Aguarda o script carregar (caso o HTML não tenha funcionado)
          const scriptCheckInterval = setInterval(() => {
            if (window.VLibras) {
              clearInterval(scriptCheckInterval);
              tryInitVLibras();
            }
          }, 200);

          // Timeout de segurança
          setTimeout(() => {
            clearInterval(scriptCheckInterval);
          }, 10000);
        }
      }
    }, 2000);

    // Pré-processa elementos quando o componente monta (múltiplas vezes para garantir)
    preProcessReactElements();
    
    // Pré-processa novamente após um pequeno delay para capturar elementos React
    const initialProcessTimer = setTimeout(() => {
      preProcessReactElements();
    }, 100);
    
    // Pré-processa após renderização completa do React
    const reactProcessTimer = setTimeout(() => {
      preProcessReactElements();
    }, 500);
    
    // Observa mudanças no DOM para pré-processar novos elementos (debounced para performance)
    let domObserverTimeout = null;
    const domObserver = new MutationObserver((mutations) => {
      // Debounce para evitar processamento excessivo
      clearTimeout(domObserverTimeout);
      domObserverTimeout = setTimeout(() => {
        // Só processa se houver mudanças relevantes
        const hasRelevantChanges = mutations.some(mutation => 
          mutation.addedNodes.length > 0 || 
          mutation.type === 'childList'
        );
        if (hasRelevantChanges) {
          preProcessReactElements();
        }
      }, 200);
    });
    
    // Observa mudanças no body para capturar novos elementos React
    if (document.body) {
      domObserver.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: false,
        attributes: false // Não observa mudanças de atributos para melhor performance
      });
    }
    
    // Observa mudanças de rota do React Router para processar novos elementos
    const routeObserver = new MutationObserver(() => {
      // Quando a rota muda, novos elementos são renderizados
      setTimeout(() => {
        preProcessReactElements();
      }, 300);
    });
    
    // Observa o container root do React
    const rootElement = document.getElementById('root');
    if (rootElement) {
      routeObserver.observe(rootElement, {
        childList: true,
        subtree: true,
        characterData: false
      });
    }
    
    return () => {
      clearTimeout(timer);
      clearTimeout(initialProcessTimer);
      clearTimeout(reactProcessTimer);
      clearInterval(checkInterval);
      if (observer) {
        observer.disconnect();
      }
      if (domObserver) {
        domObserver.disconnect();
      }
      if (routeObserver) {
        routeObserver.disconnect();
      }
      if (domObserverTimeout) {
        clearTimeout(domObserverTimeout);
      }
      if (typeof window.removeEventListener !== 'undefined') {
        window.removeEventListener('vlibras:initialized', handleInitialized);
        window.removeEventListener('vlibras:prerender-ready', handlePreRenderReady);
      }
    };
  }, []);

  return null;
};

export default VLibras;

