type Point = number;
type Distance = number;
type Angle = number;

type Position = { x: Point; y: Point };

enum CarriageState {
  UP,
  DOWN
}

enum LineColor {
  BLACK = "чёрный",
  RED = "красный",
  GREEN = "зелёный"
}

interface Logger {
  log(message: string): void;
}

class LogToConsole implements Logger {
  log(message: string): void {
    console.log(message);
  }
}

class Plotter {
  private position: Position;
  private angle: Angle;
  private color: LineColor;
  private carriageState: CarriageState;
  private logger: Logger;

  constructor(loggerClass: { new (): Logger }) {
    this.logger = new loggerClass();
    this.position = { x: 0, y: 0 };
    this.angle = 0.0;
    this.color = LineColor.BLACK;
    this.carriageState = CarriageState.UP;
  }

  move(distance: Distance): void {
    const newPosition = this.calcNewPosition(distance);

    if (this.carriageState === CarriageState.DOWN) {
      this.drawLine(this.position, newPosition, this.color);
    } else {
      this.logger.log(
        `Передвигаем на ${distance} от точки (${this.position.x}, ${this.position.y})`
      );
    }

    this.position = newPosition;
  }

  turn(angle: Angle): void {
    this.angle = (this.angle + angle) % 360.0;
    this.logger.log(`Поворачиваем на ${angle} градусов`);
  }

  carriageUp(): void {
    this.carriageState = CarriageState.UP;
    this.logger.log("Поднимаем каретку");
  }

  carriageDown(): void {
    this.carriageState = CarriageState.DOWN;
    this.logger.log("Опускаем каретку");
  }

  setColor(color: LineColor): void {
    this.color = color;
    this.logger.log(`Устанавливаем ${color} цвет линии.`);
  }

  setPosition(position: Position): void {
    this.position = position;
    this.logger.log(`Устанавливаем позицию каретки в (${position.x}, ${position.y}).`);
  }

  private calcNewPosition(distance: Distance): Position {
    const angleInRads = this.angle * (Math.PI / 180.0);
    const x = this.position.x + distance * Math.cos(angleInRads);
    const y = this.position.y + distance * Math.sin(angleInRads);
    return { x: Math.round(x), y: Math.round(y) };
  }

  private drawLine(from: Position, to: Position, color: LineColor): void {
    this.logger.log(
      `...Чертим линию из (${from.x}, ${from.y}) в (${to.x}, ${to.y}) используя ${color} цвет.`
    );
  }
}

function drawTriangle(plt: Plotter, size: Distance): void {
  plt.carriageDown();
  for (let i = 0; i < 3; ++i) {
    plt.move(size);
    plt.turn(120.0);
  }
  plt.carriageUp();
}

function drawSquare(plt: Plotter, size: Distance): void {
  plt.carriageDown();
  for (let i = 0; i < 4; ++i) {
    plt.move(size);
    plt.turn(90.0);
  }
  plt.carriageUp();
}

const plotter = new Plotter(LogToConsole);

plotter.setColor(LineColor.GREEN);
drawTriangle(plotter, 100.0);

plotter.setPosition({ x: 10, y: 10 });
plotter.setColor(LineColor.RED);
drawSquare(plotter, 80.0);
