import process from 'node:process';
import fs from 'node:fs';
import childProcess from 'node:child_process';

const child = childProcess.spawn(process.execPath, ['-e', 'setInterval(() => {}, 1000)'], {
	stdio: 'ignore',
});

fs.writeFileSync(process.argv[2], String(child.pid));

setInterval(() => {}, 1000);
