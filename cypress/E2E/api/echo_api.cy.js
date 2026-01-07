describe('Echo Server - API Tests', () => {
  it('GET /v1/qa/test1 should return status 200', () => {
    cy.request('https://echo-serv.tbxnet.com/v1/qa/test1')
      .then((response) => {
        expect(response.status).to.eq(200)
        expect(response.duration).to.be.lessThan(3000)
        expect(response.headers).to.have.property('content-type')
      })
  })

})

it('GET /v1/qa/test2 should return 500 system error', () => {
  cy.request({
    method: 'GET',
    url: 'https://echo-serv.tbxnet.com/v1/qa/test2',
    failOnStatusCode: false
  }).then((response) => {
    expect(response.status).to.eq(500)
    expect(response.duration).to.be.lessThan(3000)
    expect(response.body).to.have.property('code', 'SYS-ERR')
    expect(response.body).to.have.property('message', 'An Error')
  })
})