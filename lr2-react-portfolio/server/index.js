import { app } from './app.js';
import { connect } from './db.js';

await connect();
const port = Number(process.env.PORT || 4108);
app.listen(port, '127.0.0.1', () => console.log('Portfolio API on port ' + port));
