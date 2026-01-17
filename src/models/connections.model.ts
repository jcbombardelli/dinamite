import { HsmOptions } from '@dinamonetworks/hsm-dinamo/dist/hsm/interfaces/session';
import { connect } from 'http2';

export type ConnectionType = HsmOptions & {
  name: string;
  savePassword?: boolean;
  isDefault?: boolean;
}

export type ConnectionsType = ConnectionType[];


export class ConnectionsModel {
  private readonly _connections: ConnectionsType;

  constructor(connections: ConnectionsType) {
    this._connections = connections;
  }

  public get connections(): ConnectionsType {
    return this._connections;
  }

  public get defaultConnection(): ConnectionType | undefined {
    return this._connections.find(conn => conn.isDefault);
  }

  public connectionByName(name: string): ConnectionType | undefined {
    return this._connections.find(conn => conn.name === name);
  }

  public static fromJSON(json: any): ConnectionsModel {
    const connections: ConnectionsType = json.map((conn: ConnectionType) => ({
      name: conn.name,
      isDefault: conn.isDefault || false,
      host: conn.host,
      port: conn.port,
    }));
    return new ConnectionsModel(connections);
  }

  public toJSON(): any {
    return this._connections.map(conn => ({
      name: conn.name,
      isDefault: conn.isDefault,
      host: conn.host,
      port: conn.port,
    }));
  }

}
