import * as jwt from 'jsonwebtoken';


export class JWTController {
  private secret: string;

  constructor(secret: string) {
    this.secret = secret;
  }

  public sign(payload: object, expiresIn: string): string {
    return jwt.sign(payload, this.secret, { expiresIn: expiresIn as string | number });
  }

  public verify(token: string): object | null {
    try {
      const decoded = jwt.verify(token, this.secret);
      return typeof decoded === 'object' && decoded !== null ? decoded : null;
    } catch (error) {
      return null;
    }
  }
}