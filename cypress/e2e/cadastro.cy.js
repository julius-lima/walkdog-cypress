describe('Cadastro', () => {

  const walker = {
    name: 'Julio Lima',
    email: 'julio.llima@live.com',
    cpf: '84739383055',
    cep: '09111590',
    number: '170',
    info: '15º Andar',
    document: 'rgexe.jpg'
  }

  it('deve cadastrar um novo walker', () => {

    cy.submitSignUpForm(walker)

    cy.get('#swal2-html-container')
      .should('be.visible')
      .and('have.text', 'Recebemos o seu cadastro e em breve retornaremos o contato.')

  })

  it('não deve cadastrar com um email incorreto', () => {
    cy.submitSignUpForm({...walker, email: 'www.teste.com.br'})

    cy.get('.alert-error')
      .should('be.visible')
      .and('have.text', 'Informe um email válido')

  })

  it('não deve cadastrar com numero igual a zero', () => {

    cy.submitSignUpForm({...walker, number: '0'})

    cy.get('.alert-error')
      .should('be.visible')
      .and('have.text', 'Informe um número maior que zero')

  })

})
