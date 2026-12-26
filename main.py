import sys
data = sys.stdin.buffer.read().strip()
out = []
i = 0
n = len(data)
while i < n:
    ch = data[i:i+1]
    i += 1
    cnt = 0
    while i < n and 48 <= data[i] <= 57:
        cnt = cnt * 10 + data[i] - 48
        i += 1
    out.append(ch * cnt)
sys.stdout.buffer.write(b"".join(out))
