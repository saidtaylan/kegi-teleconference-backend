import aws from "aws-sdk";

// burada bir class içerisinde aws servisleri başlatılacak ve gerekli configleri yapılacak Her bir servisin dosyasında da bu class import edilecek.
/* class AWS {
    private sqs;
    private s3;
    constructor() {
        aws.config.update({ region: 'eu-central-1' })
        this.sqs = this.setupS3()
        this.s3 = this.setupSQS()
    }

    setupS3() {
        return new aws.S3({
            accessKeyId: process.env.AWS_ACCESS_KEY_ID,
            secretAccessKey: process.env.AWS_ACCESS_SECRET_KEY
        });
    }

    setupSQS() {
        return new aws.SQS({ apiVersion: '2012-11-05' });
    }
    getS3() {
        return this.s3
    }
    getSQS() {
        return this.sqs
    }
}

const awsInstance = new AWS()
export default awsInstance */