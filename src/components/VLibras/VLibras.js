import { useEffect } from 'react';

/**
 * Componente VLibras - Widget de tradução para Libras
 * 
 * A inicialização principal é feita no index.html para garantir
 * carregamento precoce. Este componente serve como backup e
 * verificação adicional.
 */
const VLibras = () => {
  useEffect(() => {
    // Verifica se já foi inicializado ou está carregando (evita duplicação)
    if (window.vlibrasInitialized || window.vlibrasWidgetInstance || window.vlibrasLoading) {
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
            return true;
          }
        }
      } catch (error) {
        console.error('[VLibras React] Erro ao inicializar:', error);
      }
      return false;
    };

    // Escuta evento de inicialização bem-sucedida
    const handleInitialized = () => {
      console.log('[VLibras React] Widget inicializado pelo script HTML');
    };
    
    if (typeof window.addEventListener !== 'undefined') {
      window.addEventListener('vlibras:initialized', handleInitialized);
    }

    // Aguarda um pouco para não interferir com a inicialização do HTML
    const timer = setTimeout(() => {
      // Só tenta se ainda não foi inicializado e não está carregando
      if (!window.vlibrasInitialized && !window.vlibrasWidgetInstance && !window.vlibrasLoading) {
        if (window.VLibras) {
          tryInitVLibras();
        } else {
          // Aguarda o script carregar (caso o HTML não tenha funcionado)
          const checkInterval = setInterval(() => {
            if (window.VLibras) {
              clearInterval(checkInterval);
              tryInitVLibras();
            }
          }, 200);

          // Timeout de segurança
          setTimeout(() => {
            clearInterval(checkInterval);
          }, 10000);
        }
      }
    }, 2000);

    return () => {
      clearTimeout(timer);
      if (typeof window.removeEventListener !== 'undefined') {
        window.removeEventListener('vlibras:initialized', handleInitialized);
      }
    };
  }, []);

  return null;
};

export default VLibras;

