export const hashPassword = async (password, algorithm) => {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  
  let hashAlgo;
  switch(algorithm) {
    case 'SHA-256':
      hashAlgo = 'SHA-256';
      break;
    case 'SHA-512':
      hashAlgo = 'SHA-512';
      break;
    case 'SHA-1':
      hashAlgo = 'SHA-1';
      break;
    default:
      hashAlgo = 'SHA-256';
  }
  
  const hashBuffer = await crypto.subtle.digest(hashAlgo, data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
};

export const generateKeyPair = async () => {
  const keyPair = await crypto.subtle.generateKey(
    {
      name: "RSA-OAEP",
      modulusLength: 2048,
      publicExponent: new Uint8Array([1, 0, 1]),
      hash: "SHA-256",
    },
    true,
    ["encrypt", "decrypt"]
  );
  return keyPair;
};

export const exportKey = async (key, type) => {
  const exported = await crypto.subtle.exportKey(
    type === 'public' ? 'spki' : 'pkcs8',
    key
  );
  const exportedAsString = String.fromCharCode.apply(null, new Uint8Array(exported));
  const exportedAsBase64 = btoa(exportedAsString);
  return `-----BEGIN ${type.toUpperCase()} KEY-----\n${exportedAsBase64}\n-----END ${type.toUpperCase()} KEY-----`;
};

export const importKey = async (pem, type) => {
  const pemHeader = `-----BEGIN ${type.toUpperCase()} KEY-----`;
  const pemFooter = `-----END ${type.toUpperCase()} KEY-----`;
  const pemContents = pem.substring(pemHeader.length, pem.length - pemFooter.length).trim();
  const binaryDerString = atob(pemContents);
  const binaryDer = new Uint8Array(binaryDerString.length);
  for (let i = 0; i < binaryDerString.length; i++) {
    binaryDer[i] = binaryDerString.charCodeAt(i);
  }
  
  return await crypto.subtle.importKey(
    type === 'public' ? 'spki' : 'pkcs8',
    binaryDer.buffer,
    {
      name: "RSA-OAEP",
      hash: "SHA-256",
    },
    true,
    type === 'public' ? ["encrypt"] : ["decrypt"]
  );
};

export const encryptData = async (plainText, publicKey) => {
  const encoder = new TextEncoder();
  const data = encoder.encode(plainText);
  const encrypted = await crypto.subtle.encrypt(
    { name: "RSA-OAEP" },
    publicKey,
    data
  );
  const encryptedArray = Array.from(new Uint8Array(encrypted));
  return btoa(String.fromCharCode.apply(null, encryptedArray));
};

export const decryptData = async (cipherText, privateKey) => {
  const encryptedData = Uint8Array.from(atob(cipherText), c => c.charCodeAt(0));
  const decrypted = await crypto.subtle.decrypt(
    { name: "RSA-OAEP" },
    privateKey,
    encryptedData
  );
  const decoder = new TextDecoder();
  return decoder.decode(decrypted);
};