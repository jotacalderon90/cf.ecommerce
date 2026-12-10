'use strict';

const {
  WebpayPlus,
  Options,
  IntegrationApiKeys,
  Environment,
  IntegrationCommerceCodes
} = require('transbank-sdk');

const logger = require('cl.jotacalderon.cf.framework/lib/log')(__filename);
const request = require('cl.jotacalderon.cf.framework/lib/request');

const apiBase = '/api/integration';

const pathConfig = '/archivosprivados/configuraciones/webpay.json';
const pathEncoded = Buffer.from(pathConfig, 'utf8').toString('base64');

const getBaseURL = function(domain) {
  if (process.env.NODE_ENV === 'production' && process.env.FRONT_MULTIDOMAIN === '1') {
    return 'https://archivosprivados.' + domain;
  } else {
    return process.env.HOST_ARCHIVOSPRIVADOS;
  }
}

const getOptions = function(domain) {
  return {
    headers: {
      'user-agent': 'cf.ecommerce',
      'origin': 'ecommerce.' + domain
    }
  }
}

// Funcion que valida si existe configuracion webpay, utilizado cuando se genera la cotización
async function has(domain, getFile) {
  try {
    
    const baseURL = getBaseURL(domain);
    const options = getOptions(domain);
    
    // 1. Verificar existencia
    const existsResponse = await request.get(`${baseURL}${apiBase}/exists/${pathEncoded}`, options);
    
    logger.info(existsResponse);
    
    if (existsResponse?.data?.statusCode !== 200) {
      logger.error(domain);
      logger.error('exist');
      logger.error(existsResponse);
      return false;
    }
    
    const existsJson = JSON.parse(existsResponse.data.body);
    
    if (existsJson.data !== true) {
      return false;
    }
    
    if(getFile) {
      const contentResponse = await request.get(`${baseURL}${apiBase}/get/${pathEncoded}`, options);

      logger.info(contentResponse);
      
      if(contentResponse.data.statusCode === 200) {
        
        const json = JSON.parse(contentResponse.data.body);
        return json;
        
      } else {
        
        logger.error(domain);
        logger.error('get');
        logger.error(contentResponse);
        return false;
      }
    } else {
      return true;
    }
    
  } catch(error) {
    logger.error(error);
    return false;
  }
}

// Funcion que retorna objeto webpay, utilizada cuando se pincha boton pagar en el correo :)
async function getWebpay(host) {
  
  const webpayJson = await has(host,true);
  if(webpayJson) {
    
    const isProduction = webpayJson.TBK_ENV === 'production';

    const options = isProduction
      ? new Options(
          webpayJson.TBK_API_KEY_ID,
          webpayJson.TBK_API_KEY_SECRET,
          Environment.Production
        )
      : new Options(
          IntegrationCommerceCodes.WEBPAY_PLUS,
          IntegrationApiKeys.WEBPAY,
          Environment.Integration
        );
    
    const wp = new WebpayPlus.Transaction(options);
    return wp;
    
  }
}

// Crear transacción
async function crearTransaccion(host, buyOrder, sessionId, mount, returnUrl) {
  const webpay = await getWebpay(host);
  const response = webpay.create(
    buyOrder,
    sessionId,
    mount,
    returnUrl
  );

  // response.url   → URL del formulario Webpay
  // response.token → token de la transacción
  return response;
}

// Confirmar transacción (después del retorno del usuario)
async function confirmarTransaccion(host, token) {
  const webpay = await getWebpay(host);
  const response = webpay.commit(token);

  // response.response_code === 0  → aprobada
  // response.status               → 'AUTHORIZED', 'FAILED', etc.
  return response;
}

module.exports = { has, crearTransaccion, confirmarTransaccion };