const createResponse = (status, message, data = null) => {
    return {
      status,
      message,
      ...(data && { data })
    };
  };
  
  export default  createResponse ;