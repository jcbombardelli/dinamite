export class LogUtil {

  public static start(serviceName: string): Date {
    const startDate = new Date();

    console.clear();
    console.info(`🧪 Running ${serviceName} at ${startDate.toLocaleString('pt-BR')}\n`);

    return startDate;
  }

  public static partial(message: string, startedAt?: Date): void {

    const messageWithTime = startedAt ? `${(new Date().getTime() - startedAt.getTime())/1000} s` : '';
    console.info(`${message}. Partial ${messageWithTime} \n`);

  }

  public static teardown(serviceName: string, startedAt?: Date): void {
    console.log(`\n`)
    const finishAt = new Date()
    if(startedAt)
      console.log(`⏱️  Running for ${(finishAt.getTime() - startedAt.getTime())/1000} seconds`);


    const memoryUsed = process.memoryUsage().heapUsed / 1024 / 1024;
    console.log(`💽 Memory used approximately ${Math.round(memoryUsed * 100) / 100} MB`);
    console.log(`✅ Finish ${serviceName} script on ${process.env.ENV} at ${finishAt.toLocaleString('pt-BR')}`)
    process.exit(0);
  }
}
