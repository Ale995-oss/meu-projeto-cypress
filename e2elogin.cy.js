describe('Página de Login', () => {

  it('Deve preencher os dados de acesso', () => {
    // Abre a sua página de login
    cy.visit('login.html') 

    // Aqui o robô digita no seu campo de email
    // (estou usando 'input' porque é o padrão, vamos testar!)
    cy.get('input').first().type('teste@email.com')

    // Aqui ele digita na senha
    cy.get('input[type="password"]').type('123456')

    // Aqui ele clica no botão de entrar
    cy.get('button').click()
  })

  it('deve mostar erro com email vazio',()=>{
    cy.visit ('login.html')
    cy.get('button').click()
    cy.get('#spnErro',{timeout:2000}).should('be.visible').and('contain','campo E-mail obrigatorio.')
  })

  it('Deve mostrar erro com senha vazia ',()=>{
    cy.visit('login.html')
    cy.get('input').first().type('teste@email.com')
    cy.get('button').click()
    cy.get('#spnErro',{timeout:2000}).should('be.visible').and('contain','campo senha obrigatorio')
  })

})
