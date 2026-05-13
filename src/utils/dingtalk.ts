export const dingtalkConfig = {
  appId: 'a9946d9d-3f31-403c-b3b4-f6096c6c9905',
  agentId: '4576034130',
  clientId: 'dinglx3kzzujwoanbsan',
  clientSecret: 'bLAzodkcO5****crUI',
  redirectUri: 'http://localhost:5173',
}

export const getAuthUrl = () => {
  const params = new URLSearchParams({
    response_type: 'code',
    client_id: dingtalkConfig.clientId,
    redirect_uri: dingtalkConfig.redirectUri,
    scope: 'openid+corpid',
    state: 'STATE',
  })
  return `https://oapi.dingtalk.com/connect/qrconnect?${params.toString()}`
}

export const getAccessToken = async (code: string) => {
  const params = new URLSearchParams({
    grant_type: 'authorization_code',
    client_id: dingtalkConfig.clientId,
    client_secret: dingtalkConfig.clientSecret,
    code,
    redirect_uri: dingtalkConfig.redirectUri,
  })
  
  const response = await fetch(`https://oapi.dingtalk.com/sns/gettoken?${params.toString()}`)
  return response.json()
}

export const getUserInfo = async (accessToken: string, openid: string) => {
  const response = await fetch(`https://oapi.dingtalk.com/sns/getuserinfo?access_token=${accessToken}&openid=${openid}`)
  return response.json()
}
