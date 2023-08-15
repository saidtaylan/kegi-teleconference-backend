FROM golang:stretch

WORKDIR /transporter

COPY . .
RUN go build ./cmd/signal/grpc/main.go

CMD ["./main", "-c", "config.toml"]