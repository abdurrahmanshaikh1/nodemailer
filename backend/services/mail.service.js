import nodemailer from 'nodemailer'

const transport = nodemailer.createTransport({
    service:'gmail',
    auth:{
        user:'abdurrahmanshaikh121212@gmail.com',

        //google app password 
        pass:"xsbzqbzauyqhcptd"
    }
})

export const sendMail = async (to, subject, html)=> {
    let info = {
        to,
    subject,
    html
    }

    return await transport.sendMail(info)
}